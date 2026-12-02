/**
 * M8-04: la medición de la página de venta. Criterios (a), (e) y (h) de la
 * ficha: `registrar` no falla sin `gtag`, solo acepta la lista cerrada de
 * eventos, ningún evento lleva datos personales, la respuesta del aviso se
 * lee sin error con el almacenamiento bloqueado y el identificador se valida.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { ORDEN_CAMPOS } from "@/lib/solicitud";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  EVENTOS,
  GA_ID,
  eventoDesdeAtributos,
  guardarConsentimiento,
  idMedicion,
  leerConsentimiento,
  registrar,
  validarEvento,
} from "@/lib/medicion";

const MODULO = pathToFileURL(
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src/lib/medicion.ts")
).href;

type ConVentana = { window?: { gtag?: (...a: unknown[]) => void } };
const g = globalThis as ConVentana;

test("registrar no lanza ni envía nada sin window.gtag", () => {
  delete g.window;
  assert.equal(registrar("ver_precios"), false);
  g.window = {};
  assert.equal(registrar("clic_cta", { lugar: "portada" }), false);
  delete g.window;
});

test("registrar llama a gtag con el evento y los datos limpios", () => {
  const llamadas: unknown[][] = [];
  g.window = { gtag: (...a: unknown[]) => void llamadas.push(a) };
  assert.equal(registrar("clic_cta", { lugar: "portada", plan: "tienda" }), true);
  assert.deepEqual(llamadas, [["event", "clic_cta", { lugar: "portada", plan: "tienda" }]]);
  delete g.window;
});

test("la lista de eventos es cerrada: 8 eventos y nada fuera de ella", () => {
  assert.deepEqual(Object.keys(EVENTOS).sort(), [
    "abrir_demo",
    "clic_cta",
    "clic_whatsapp",
    "formulario_enviado",
    "formulario_error",
    "formulario_inicio",
    "usar_calculadora",
    "ver_precios",
  ]);
  assert.equal(validarEvento("compra"), null);
  assert.equal(validarEvento("page_view"), null);
  const llamadas: unknown[][] = [];
  g.window = { gtag: (...a: unknown[]) => void llamadas.push(a) };
  assert.equal(registrar("inventado" as never), false);
  assert.equal(llamadas.length, 0);
  delete g.window;
});

test("ningún evento acepta nombre, email, whatsapp ni mensaje", () => {
  for (const evento of Object.keys(EVENTOS)) {
    for (const clave of ["nombre", "email", "whatsapp", "mensaje"]) {
      assert.equal(validarEvento(evento, { [clave]: "x" }), null, `${evento}.${clave}`);
      assert.equal((EVENTOS as Record<string, readonly string[]>)[evento].includes(clave), false);
    }
  }
});

test("los valores son identificadores cortos, nunca texto libre", () => {
  assert.equal(validarEvento("formulario_error", { campo: "email" })?.campo, "email");
  assert.equal(validarEvento("formulario_error", { campo: "juan@correo.pe" }), null);
  assert.equal(validarEvento("clic_cta", { lugar: "Hola, soy Juan" }), null);
  assert.equal(validarEvento("clic_cta", { lugar: "x".repeat(41) }), null);
});

test("los atributos data-* de un botón se convierten en evento", () => {
  assert.deepEqual(eventoDesdeAtributos({ evento: "clic_cta", lugar: "portada", plan: "tienda" }), {
    evento: "clic_cta",
    datos: { lugar: "portada", plan: "tienda" },
  });
  assert.deepEqual(eventoDesdeAtributos({ evento: "abrir_demo", demo: "tienda", lugar: "demo" }), {
    evento: "abrir_demo",
    datos: { demo: "tienda", lugar: "demo" },
  });
  assert.equal(eventoDesdeAtributos({ evento: "otro" }), null);
  assert.equal(eventoDesdeAtributos({}), null);
});

test("el identificador solo se acepta con el formato G-XXXXXX", () => {
  assert.equal(idMedicion("G-ABC1234"), "G-ABC1234");
  assert.equal(idMedicion(" G-ABCDEF123456 "), "G-ABCDEF123456");
  for (const malo of ["", undefined, null, "UA-12345-1", "G-abc1234", "G-123", "G-ABCDEFGHIJKLM", "GTM-ABC1234"]) {
    assert.equal(idMedicion(malo), null, String(malo));
  }
});

test("sin NEXT_PUBLIC_GA_ID no hay identificador; con uno mal escrito, tampoco", async () => {
  assert.equal(GA_ID, null);
  const antes = process.env.NEXT_PUBLIC_GA_ID;
  process.env.NEXT_PUBLIC_GA_ID = "G-MAL";
  const m1 = await import(`${MODULO}?mal`);
  assert.equal(m1.GA_ID, null);
  process.env.NEXT_PUBLIC_GA_ID = "G-PRUEBA123";
  const m2 = await import(`${MODULO}?bien`);
  assert.equal(m2.GA_ID, "G-PRUEBA123");
  if (antes === undefined) delete process.env.NEXT_PUBLIC_GA_ID;
  else process.env.NEXT_PUBLIC_GA_ID = antes;
});

test("la respuesta del aviso se recuerda y el almacenamiento bloqueado no da error", () => {
  const datos = new Map<string, string>();
  const almacen = { getItem: (k: string) => datos.get(k) ?? null, setItem: (k: string, v: string) => void datos.set(k, v) };
  assert.equal(leerConsentimiento(almacen), null);
  assert.equal(guardarConsentimiento(almacen, "aceptado"), true);
  assert.equal(leerConsentimiento(almacen), "aceptado");
  assert.equal(guardarConsentimiento(almacen, "rechazado"), true);
  assert.equal(leerConsentimiento(almacen), "rechazado");

  const bloqueado = {
    getItem: () => {
      throw new Error("SecurityError");
    },
    setItem: () => {
      throw new Error("SecurityError");
    },
  };
  assert.equal(leerConsentimiento(bloqueado), null);
  assert.equal(guardarConsentimiento(bloqueado, "aceptado"), false);
  assert.equal(leerConsentimiento(null), null);
});

test("cada campo del formulario y cada resultado del envío son valores válidos", () => {
  for (const campo of ORDEN_CAMPOS) assert.ok(validarEvento("formulario_error", { campo }), campo);
  for (const modo of ["tienda", "demo"])
    for (const resultado of ["tienda", "tienda-por-correo", "demo", "error"])
      assert.ok(validarEvento("formulario_enviado", { modo, resultado }), `${modo}/${resultado}`);
});

test("todo evento escrito en los componentes está en la lista cerrada", () => {
  const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src");
  const archivos = (dir: string): string[] =>
    readdirSync(dir).flatMap((n) => {
      const p = path.join(dir, n);
      return statSync(p).isDirectory() ? archivos(p) : [p];
    });
  const usados = new Set<string>();
  for (const a of archivos(SRC).filter((x) => x.endsWith(".tsx"))) {
    for (const m of readFileSync(a, "utf8").matchAll(/(?:data-evento|\bevento)="([^"]+)"/g)) usados.add(m[1]);
    for (const m of readFileSync(a, "utf8").matchAll(/registrar(?:UnaVez)?\("([^"]+)"/g)) usados.add(m[1]);
  }
  assert.ok(usados.size >= 6, `solo ${usados.size} eventos usados`);
  for (const e of usados) assert.ok(e in EVENTOS, `evento desconocido: ${e}`);
});
