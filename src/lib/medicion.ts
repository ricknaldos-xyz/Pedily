/**
 * M8-04 (2-dic-2026): medición de la página de venta.
 *
 * - Lista cerrada de eventos, cada uno con sus claves permitidas. Ningún
 *   evento lleva nombre, correo, teléfono ni texto libre: los valores son
 *   identificadores cortos (`portada`, `tienda`, `email`…).
 * - `registrar` llama a `window.gtag` solo si existe; si no, no hace nada.
 *   `gtag` solo existe cuando hay `NEXT_PUBLIC_GA_ID` válido y el visitante
 *   aceptó la cookie de medición (`components/layout/Medicion.tsx`).
 *
 * Sin React: se prueba con `node --test` (scripts/pruebas/medicion.test.ts).
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Evento → claves que puede llevar. Lista cerrada. */
export const EVENTOS = {
  clic_whatsapp: ["lugar"],
  clic_cta: ["lugar", "plan"],
  /** `demo`: tienda, kiosko, panel o bot. DF-10: M8-46 lo cambia por el video. */
  abrir_demo: ["demo", "lugar"],
  usar_calculadora: ["herramienta"],
  ver_precios: [],
  formulario_inicio: [],
  formulario_error: ["campo"],
  formulario_enviado: ["modo", "resultado"],
} as const satisfies Record<string, readonly string[]>;

export type EventoMedicion = keyof typeof EVENTOS;
export type DatosMedicion = Record<string, string>;

/** Claves que nunca puede llevar un evento, aunque alguien las añada a la lista. */
export const CLAVES_PROHIBIDAS = ["nombre", "email", "whatsapp", "mensaje", "telefono", "correo"] as const;

/** Un valor es un identificador corto, nunca texto libre. */
const VALOR_RE = /^[A-Za-z0-9_-]{1,40}$/;

export function esEvento(evento: string): evento is EventoMedicion {
  return Object.prototype.hasOwnProperty.call(EVENTOS, evento);
}

/**
 * Devuelve los datos limpios si el evento y sus datos son válidos, o `null`.
 * Rechaza eventos fuera de la lista, claves no permitidas o prohibidas y
 * valores que no sean identificadores cortos.
 */
export function validarEvento(evento: string, datos: DatosMedicion = {}): DatosMedicion | null {
  if (!esEvento(evento)) return null;
  const permitidas: readonly string[] = EVENTOS[evento];
  const limpios: DatosMedicion = {};
  for (const [clave, valor] of Object.entries(datos)) {
    if ((CLAVES_PROHIBIDAS as readonly string[]).includes(clave)) return null;
    if (!permitidas.includes(clave)) return null;
    if (typeof valor !== "string" || !VALOR_RE.test(valor)) return null;
    limpios[clave] = valor;
  }
  return limpios;
}

function gtagActual(): Window["gtag"] | undefined {
  const w = (globalThis as { window?: Window }).window;
  return typeof w?.gtag === "function" ? w.gtag : undefined;
}

/** Registra un evento. Devuelve `true` si se envió a `gtag`. Nunca lanza. */
export function registrar(evento: EventoMedicion, datos: DatosMedicion = {}): boolean {
  const limpios = validarEvento(evento, datos);
  if (!limpios) return false;
  const gtag = gtagActual();
  if (!gtag) return false;
  try {
    gtag("event", evento, limpios);
    return true;
  } catch {
    return false;
  }
}

const enviadosUnaVez = new Set<string>();

/** Como `registrar`, pero una sola vez por página cargada (p. ej. usar una calculadora). */
export function registrarUnaVez(evento: EventoMedicion, datos: DatosMedicion = {}): boolean {
  const clave = `${evento}:${JSON.stringify(datos)}`;
  if (enviadosUnaVez.has(clave)) return false;
  const enviado = registrar(evento, datos);
  if (enviado) enviadosUnaVez.add(clave);
  return enviado;
}

/**
 * Lee el evento de un elemento con `data-evento` (los botones de servidor no
 * tienen manejador propio; `Medicion.tsx` escucha los clics en `document`).
 */
export function eventoDesdeAtributos(
  dataset: Record<string, string | undefined>
): { evento: EventoMedicion; datos: DatosMedicion } | null {
  const evento = dataset.evento;
  if (!evento || !esEvento(evento)) return null;
  const datos: DatosMedicion = {};
  for (const clave of EVENTOS[evento] as readonly string[]) {
    const valor = dataset[clave];
    if (valor) datos[clave] = valor;
  }
  return validarEvento(evento, datos) ? { evento, datos } : null;
}

/** Identificador de GA4: solo `G-` y de 6 a 12 letras o cifras. Si no, `null`. */
export function idMedicion(valor: string | undefined | null): string | null {
  const v = valor?.trim() ?? "";
  return /^G-[A-Z0-9]{6,12}$/.test(v) ? v : null;
}

/** `NEXT_PUBLIC_GA_ID` validado. Vacío o mal escrito: no se carga nada. */
export const GA_ID = idMedicion(process.env.NEXT_PUBLIC_GA_ID);

export type Consentimiento = "aceptado" | "rechazado";
export const CLAVE_CONSENTIMIENTO = "medicion-consentimiento";

type Almacen = Pick<Storage, "getItem" | "setItem">;

/** Respuesta guardada, o `null` si no hay o el almacenamiento está bloqueado. */
export function leerConsentimiento(almacen: Almacen | null | undefined): Consentimiento | null {
  try {
    const v = almacen?.getItem(CLAVE_CONSENTIMIENTO);
    return v === "aceptado" || v === "rechazado" ? v : null;
  } catch {
    return null;
  }
}

/** Guarda la respuesta; si el almacenamiento está bloqueado, no lanza. */
export function guardarConsentimiento(almacen: Almacen | null | undefined, valor: Consentimiento): boolean {
  try {
    if (!almacen) return false;
    almacen.setItem(CLAVE_CONSENTIMIENTO, valor);
    return true;
  } catch {
    return false;
  }
}
