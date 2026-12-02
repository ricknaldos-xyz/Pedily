/**
 * Versión y fecha de cada documento legal (M7-03, 2-dic-2026). Las páginas de
 * /legal leen la fecha de aquí y la casilla de aceptación (M7-06) enviará la
 * versión aceptada: ninguna página escribe su fecha a mano.
 *
 * PENDIENTE DE REVISIÓN LEGAL: son borradores (Anexo C del plan de la pista 7)
 * hasta que el abogado los revise (D7-01). Al cambiar el texto de un
 * documento, sube su versión y su fecha.
 *
 * El contrato de una página (/legal/contrato) resume los términos: lleva la
 * versión de `terminos`.
 */
export type DocumentoLegal = "terminos" | "privacidad" | "encargo";

export const DOCUMENTOS_LEGALES: Record<DocumentoLegal, { nombre: string; ruta: string; version: string; fecha: string }> = {
  terminos: {
    nombre: "Términos de suscripción",
    ruta: "/legal/terminos",
    version: "2026-12-02-borrador",
    fecha: "2026-12-02",
  },
  privacidad: {
    nombre: "Política de privacidad",
    ruta: "/legal/privacidad",
    version: "2026-12-02-borrador",
    fecha: "2026-12-02",
  },
  encargo: {
    nombre: "Encargo de tratamiento de datos",
    ruta: "/legal/encargo-de-datos",
    version: "2026-12-02-borrador",
    fecha: "2026-12-02",
  },
};

export const RUTA_CONTRATO = "/legal/contrato";

const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

/** «2026-12-02» → «2 de diciembre de 2026», sin depender del idioma del navegador. */
export function fechaLegible(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error(`Fecha legal mal escrita: ${iso}`);
  const mes = MESES[Number(m[2]) - 1];
  if (!mes) throw new Error(`Mes fuera de rango: ${iso}`);
  return `${Number(m[3])} de ${mes} de ${m[1]}`;
}

/** Texto de la cabecera de cada página legal. */
export function textoActualizado(doc: DocumentoLegal): string {
  const d = DOCUMENTOS_LEGALES[doc];
  return `Versión ${d.version} · ${fechaLegible(d.fecha)}`;
}

/**
 * Anexo 1 del encargo de datos: proveedores que reciben datos de los clientes
 * del restaurante. Copia de la tabla maestra de M7-02
 * (`pedily/_notas/legal/subencargados.md`, 2-dic-2026), con el país tal como
 * allí se verificó. La garantía de cada transferencia está pendiente del
 * abogado (A-04) y de los acuerdos de tratamiento de cada proveedor (R-14).
 */
export const SUBENCARGADOS: { nombre: string; pais: string; recibe: string; cuando?: string }[] = [
  { nombre: "Anthropic (Claude)", pais: "Estados Unidos", recibe: "Mensajes de la conversación con el asistente, nombre de perfil y pedido en curso." },
  { nombre: "OpenAI", pais: "Estados Unidos", recibe: "Mensajes que el asistente transcribe o consulta en la carta." },
  {
    nombre: "Meta (WhatsApp, Instagram y sus otros canales de mensajería)",
    pais: "Estados Unidos y otros países donde Meta tiene instalaciones o proveedores",
    recibe: "Número o perfil y contenido de los mensajes.",
  },
  { nombre: "Vercel", pais: "Estados Unidos", recibe: "Todo lo que pasa por la tienda web y el servidor (alojamiento)." },
  { nombre: "Supabase", pais: "Estados Unidos (región por defecto de la instalación)", recibe: "Base de datos, imágenes y archivos de los canales." },
  { nombre: "PostHog", pais: "Estados Unidos (servidor por defecto)", recibe: "Páginas vistas y pasos del pedido.", cuando: "Si el restaurante enciende la medición." },
  {
    nombre: "Meta (píxel de medición)",
    pais: "Estados Unidos y otros países donde Meta tiene instalaciones o proveedores",
    recibe: "Identificadores del navegador, importe y productos.",
    cuando: "Si el restaurante lo configura.",
  },
  {
    nombre: "Google (Analytics y Tag Manager)",
    pais: "Estados Unidos y otros países donde Google tiene servidores",
    recibe: "Identificadores del navegador, importe y productos.",
    cuando: "Si el restaurante enciende la medición.",
  },
  {
    nombre: "TikTok (píxel de medición)",
    pais: "Singapur, Malasia, Irlanda y Estados Unidos, entre otros",
    recibe: "Identificadores del navegador, importe y productos.",
    cuando: "Si el restaurante enciende la medición.",
  },
  { nombre: "Sentry", pais: "Estados Unidos y Alemania", recibe: "Errores del servidor, con datos del pedido en curso." },
  { nombre: "Google (Maps)", pais: "Estados Unidos y otros países donde Google tiene servidores", recibe: "Dirección de entrega." },
  {
    nombre: "Nubefact",
    pais: "Perú (sede de la empresa; no publica en qué país están sus servidores)",
    recibe: "Nombre, documento, correo y detalle de la compra, con la cuenta del restaurante.",
  },
  {
    nombre: "Culqi",
    pais: "Perú (sede de la empresa) y Estados Unidos (servidores)",
    recibe: "Tarjeta (en su propio formulario), nombre, apellido, correo, celular, dirección e importe.",
    cuando: "Si el restaurante cobra con Culqi.",
  },
  {
    nombre: "Google (reCAPTCHA)",
    pais: "Estados Unidos y otros países donde Google tiene servidores",
    recibe: "Datos técnicos del navegador en el Libro de Reclamaciones de la tienda.",
    cuando: "Si el restaurante lo configura.",
  },
  {
    nombre: "Upstash",
    pais: "Estados Unidos (región por defecto de la instalación)",
    recibe: "Mensajes del asistente en cola y número de teléfono para limitar envíos.",
    cuando: "Solo si el restaurante usa este servicio.",
  },
  {
    nombre: "Proveedor de correo de la instalación",
    pais: "Depende del proveedor de correo elegido",
    recibe: "Correo, nombre y contenido de los correos del pedido, la cuenta y el reclamo.",
  },
  {
    nombre: "PedidosYa (servicio de envíos)",
    pais: "Perú (sede de la empresa) y Estados Unidos (servidores)",
    recibe: "Nombre, celular, correo y dirección de entrega, y detalle del pedido.",
    cuando: "Solo si el restaurante usa este servicio.",
  },
  {
    nombre: "Yango (servicio de envíos)",
    pais: "Emiratos Árabes Unidos (sede de la empresa; no publica a qué países transfiere los datos)",
    recibe: "Nombre, celular y dirección de entrega, y detalle del pedido.",
    cuando: "Solo si el restaurante usa este servicio.",
  },
];
