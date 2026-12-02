/**
 * M7-03 (2-dic-2026): contrato de una página, términos y encargo de datos.
 * - `src/lib/legal.ts` da versión y fecha de los tres documentos;
 * - las páginas legales leen esa fecha y no llevan una escrita a mano;
 * - todas llevan el rótulo «PENDIENTE DE REVISIÓN LEGAL»;
 * - DF-10: ninguna promete garantía ni devolución del primer mes, y el
 *   contrato y los términos dicen la frase de cobro fijada por el dueño;
 * - el RUC y el domicilio vacíos no dejan etiquetas sueltas;
 * - los subencargados son los 18 de M7-02, todos con país.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DOCUMENTOS_LEGALES, SUBENCARGADOS, fechaLegible, textoActualizado } from "@/lib/legal";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const leer = (r: string) => readFileSync(path.join(RAIZ, r), "utf8");

const PAGINAS = {
  contrato: "src/app/legal/contrato/page.tsx",
  terminos: "src/app/legal/terminos/page.tsx",
  encargo: "src/app/legal/encargo-de-datos/page.tsx",
  privacidad: "src/app/legal/privacidad/page.tsx",
};

const FRASE_DF10 =
  "Pagas el primer mes al registrarte; te das de baja cuando quieras desde «Mi plan» y no se te vuelve a cobrar; no hay devolución del periodo pagado.";

/** Texto visible aproximado: el JSX sin comentarios ni saltos de línea. */
function textoPlano(fuente: string): string {
  return fuente
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/\{" "\}/g, " ")
    .replace(/\s+/g, " ");
}

test("legal.ts exporta versión y fecha válidas de los tres documentos", () => {
  assert.deepEqual(Object.keys(DOCUMENTOS_LEGALES).sort(), ["encargo", "privacidad", "terminos"]);
  for (const [id, d] of Object.entries(DOCUMENTOS_LEGALES)) {
    assert.match(d.version, /\S/, `versión de ${id}`);
    assert.match(d.fecha, /^\d{4}-\d{2}-\d{2}$/, `fecha de ${id}`);
    assert.match(d.ruta, /^\/legal\//, `ruta de ${id}`);
    assert.ok(existsSync(path.join(RAIZ, "src/app", d.ruta, "page.tsx")), `página de ${id}`);
  }
  assert.equal(fechaLegible("2026-12-02"), "2 de diciembre de 2026");
  assert.match(textoActualizado("encargo"), /2 de diciembre de 2026/);
});

test("las páginas legales leen la fecha de legal.ts y no la escriben a mano", () => {
  for (const [id, r] of Object.entries(PAGINAS)) {
    const f = leer(r);
    assert.match(f, /from "@\/lib\/legal"/, `${id} importa legal.ts`);
    assert.match(f, /textoActualizado\(/, `${id} usa textoActualizado`);
    assert.doesNotMatch(f, /actualizado="/, `${id} lleva una fecha escrita a mano`);
    assert.doesNotMatch(
      f,
      /\d{1,2} de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de \d{4}/i,
      `${id} lleva una fecha escrita`
    );
  }
});

test("el rótulo «PENDIENTE DE REVISIÓN LEGAL» está en el marco visible y en cada página", () => {
  assert.match(leer("src/components/pagina/PaginaLegal.tsx"), /PENDIENTE DE REVISIÓN LEGAL\. Es un borrador/);
  for (const r of Object.values(PAGINAS)) assert.match(leer(r), /PENDIENTE DE REVISIÓN LEGAL/, r);
});

test("DF-10: sin garantía ni prueba gratis, y la frase de cobro del dueño", () => {
  for (const [id, r] of Object.entries(PAGINAS)) {
    const t = textoPlano(leer(r));
    assert.doesNotMatch(t, /garant[ií]a de (30|treinta)|devolvemos (tu|el) primer|reembols/i, `${id} promete garantía`);
    assert.doesNotMatch(t, /prueba gratis|periodo de prueba/i, `${id} habla de prueba gratis`);
    assert.doesNotMatch(t, /M7-1[45]/, `${id} cita una ficha retirada`);
  }
  const contrato = textoPlano(leer(PAGINAS.contrato));
  assert.ok(contrato.includes(FRASE_DF10.slice(1)), "el contrato dice la frase de cobro de DF-10");
  const terminos = textoPlano(leer(PAGINAS.terminos));
  assert.match(terminos, /pagas con tarjeta el primer periodo/);
  assert.match(terminos, /no hacemos cobros posteriores a la baja/i);
  assert.match(terminos, /el mes ya pagado no se devuelve/);
  for (const r of [PAGINAS.contrato, PAGINAS.terminos]) {
    assert.match(textoPlano(leer(r)), /No hay cobro de alta ni permanencia/, r);
  }
});

test("sin importes escritos: el precio remite al plan y a la página de precios", () => {
  for (const r of [PAGINAS.contrato, PAGINAS.terminos]) {
    const t = textoPlano(leer(r));
    assert.doesNotMatch(t, /S\/ ?\d/, `${r} escribe un importe`);
    assert.match(t, /href="\/precios"/, `${r} remite a /precios`);
  }
});

test("RUC y domicilio vacíos no dejan etiquetas sueltas", () => {
  for (const r of [PAGINAS.contrato, PAGINAS.terminos]) {
    const f = leer(r);
    assert.match(f, /EMPRESA\.ruc && /, `${r}: RUC condicionado`);
    assert.match(f, /EMPRESA\.domicilioFiscal && /, `${r}: domicilio condicionado`);
    assert.doesNotMatch(f.replace(/\{EMPRESA\.ruc && [^}]*\}/g, ""), /RUC \{/, `${r}: etiqueta RUC suelta`);
  }
});

test("cada hueco visible lleva su comentario PENDIENTE A-nn o B-nn", () => {
  for (const r of [PAGINAS.contrato, PAGINAS.terminos, PAGINAS.encargo]) {
    const f = leer(r);
    const huecos = (f.match(/<Pendiente>/g) ?? []).length;
    const notas = (f.match(/PENDIENTE [AB]-\d{2}/g) ?? []).length;
    assert.ok(huecos > 0, `${r} sin huecos marcados`);
    assert.ok(notas >= huecos, `${r}: ${huecos} huecos y ${notas} comentarios PENDIENTE`);
  }
});

test("el anexo de subencargados trae los 18 proveedores de M7-02, con país", () => {
  assert.equal(SUBENCARGADOS.length, 18);
  for (const s of SUBENCARGADOS) {
    assert.match(s.pais, /\S/, `${s.nombre} sin país`);
    assert.match(s.recibe, /\S/, `${s.nombre} sin datos`);
  }
  assert.equal(new Set(SUBENCARGADOS.map((s) => s.nombre)).size, 18);
  assert.match(leer(PAGINAS.encargo), /SUBENCARGADOS\.map/);
});

test("las páginas nuevas están en el pie, en la navegación legal y en el sitemap", () => {
  const pie = leer("src/components/layout/Footer.tsx");
  const marco = leer("src/components/pagina/PaginaLegal.tsx");
  const mapa = leer("public/sitemap.xml");
  for (const ruta of ["/legal/contrato", "/legal/encargo-de-datos"]) {
    assert.ok(pie.includes(`href: "${ruta}"`), `pie: ${ruta}`);
    assert.ok(marco.includes(`href: "${ruta}"`), `marco: ${ruta}`);
    assert.ok(mapa.includes(`<loc>https://pedily.vercel.app${ruta}</loc>`), `sitemap: ${ruta}`);
  }
  assert.ok(readdirSync(path.join(RAIZ, "src/app/legal")).includes("contrato"));
});
