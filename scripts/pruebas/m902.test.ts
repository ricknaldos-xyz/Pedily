/**
 * M9-02 (DF-04 y DF-10, 2-dic-2026): sin cobro de alta y sin permanencia.
 * Los tres planes tienen `alta: 0`, la FAQ usa el texto fijado por el plan y
 * nada del sitio vuelve a prometer «alta gratis si te quedas».
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as planes from "@/lib/planes";
import { FAQS } from "@/lib/faq";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src");

const TEXTO_FAQ =
  "No hay cobro de alta ni permanencia: pagas mes a mes y te das de baja cuando quieras desde «Mi plan»; la baja impide el siguiente cobro y el mes ya pagado no se devuelve.";

function archivos(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = path.join(dir, n);
    return statSync(p).isDirectory() ? archivos(p) : [p];
  });
}

test("los tres planes tienen alta 0 y ya no existe la permanencia", () => {
  assert.equal(planes.PLANES.length, 3);
  for (const p of planes.PLANES) assert.equal(p.alta, 0, `alta de ${p.nombre}`);
  assert.equal("MESES_PERMANENCIA_ALTA_GRATIS" in planes, false);
  assert.equal("altaProporcional" in planes, false);
});

test("la FAQ del alta dice exactamente el texto de la nota del 2-dic", () => {
  const f = FAQS.find((x) => /alta/i.test(x.pregunta) && /m[ií]nimo de meses/i.test(x.pregunta));
  assert.ok(f, "falta la pregunta del alta");
  assert.equal(f.respuesta, TEXTO_FAQ);
  for (const x of FAQS) assert.doesNotMatch(x.respuesta, /alta gratis|meses que faltan/i, x.pregunta);
});

test("ningún archivo de src menciona la permanencia salvo el texto fijado", () => {
  const hallazgos: string[] = [];
  for (const a of archivos(SRC)) {
    readFileSync(a, "utf8")
      .split("\n")
      .forEach((l, i) => {
        if (/alta gratis/i.test(l)) hallazgos.push(`${a}:${i + 1}`);
        if (/permanencia/i.test(l) && !/No hay cobro de alta ni permanencia: pagas mes a mes/.test(l))
          hallazgos.push(`${a}:${i + 1}`);
      });
  }
  assert.deepEqual(hallazgos, []);
});
