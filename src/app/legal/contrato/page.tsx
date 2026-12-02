// PENDIENTE DE REVISIÓN LEGAL (M7-03, 2-dic-2026): contrato de una página.
// Resume los términos de suscripción (Anexo C.1 del plan de la pista 7,
// reescrito por DF-10: primer mes pagado al registrarse y sin devolución) y el
// encargo de datos (Anexo C.2). Lo revisa el abogado (A-01, D7-01) antes de
// firmarse o cobrarse. Cada hueco lleva su comentario PENDIENTE A-nn o B-nn.
import Link from "next/link";
import { PaginaLegal, Pendiente } from "@/components/pagina/PaginaLegal";
import { DOCUMENTOS_LEGALES, RUTA_CONTRATO, textoActualizado } from "@/lib/legal";
import { EMPRESA } from "@/lib/site";
import { PLANES } from "@/lib/planes";

export const metadata = {
  title: "Contrato en una página | Pedily",
  description: "Las condiciones de Pedily en una página: qué contratas, cómo pagas, cómo te vas y qué pasa con tus datos.",
};

export default function ContratoPage() {
  const terminos = DOCUMENTOS_LEGALES.terminos;
  const encargo = DOCUMENTOS_LEGALES.encargo;
  return (
    <PaginaLegal titulo="Contrato en una página" actualizado={textoActualizado("terminos")} ruta={RUTA_CONTRATO}>
      <p>
        Esto es lo esencial de tu contrato con Pedily. Lo completan los{" "}
        <Link href={terminos.ruta}>términos de suscripción</Link> y el{" "}
        <Link href={encargo.ruta}>encargo de tratamiento de datos</Link>; si algo no coincide, mandan los términos.
      </p>

      <h2>1. Quién contrata</h2>
      <p>
        El servicio lo presta {EMPRESA.razonSocial}
        {EMPRESA.ruc && <>, RUC {EMPRESA.ruc}</>}
        {EMPRESA.domicilioFiscal && <>, con domicilio en {EMPRESA.domicilioFiscal}</>}. Lo contrata quien se registra en
        nombre del restaurante y declara tener facultades para obligarlo.
      </p>

      <h2>2. Qué incluye tu plan</h2>
      <p>
        Lo que trae el plan que eliges ({PLANES.map((p) => p.nombre).join(", ")}) y sus complementos, tal como se publica
        en la <Link href="/precios">página de precios</Link> el día que contratas.
      </p>

      <h2>3. Precio</h2>
      <p>
        El precio es el de tu plan en la página de precios, con IGV incluido. Lo que cobran otros proveedores (pasarela de
        pago, comprobantes, mensajes de WhatsApp) lo pagas directamente a cada uno.
      </p>
      {/* PENDIENTE B-02 B-03: el contador confirma si la factura de la suscripción lleva detracción y desde qué importe. */}
      <Pendiente>cómo se aplica la detracción a tu factura lo confirma el contador.</Pendiente>

      <h2>4. Cómo pagas y qué pasa si no pagas</h2>
      <p>
        Pagas con tarjeta el primer mes al registrarte, solo si marcas la casilla que autoriza el cobro; si el pago no se
        aprueba, no se crea tu tienda ni se te cobra. Después cobramos cada mes o cada año, según elegiste, hasta que te
        des de baja, y te avisamos antes de cada renovación. Si un cobro falla, te avisamos y reintentamos durante 7 días;
        antes de suspender te avisamos con 48 horas de anticipación. Suspendido, tu tienda no recibe pedidos nuevos, los
        ya pagados se completan y conservas el acceso de lectura y la exportación de tus datos.
      </p>

      <h2>5. Primer mes pagado, sin devolución</h2>
      <p>
        Pagas el primer mes al registrarte; te das de baja cuando quieras desde «Mi plan» y no se te vuelve a cobrar; no
        hay devolución del periodo pagado. En el plan anual te devolvemos los meses completos que aún no empezaron.
      </p>

      <h2>6. Cómo te vas</h2>
      <p>No hay cobro de alta ni permanencia: pagas mes a mes y te das de baja cuando quieras desde «Mi plan»; la baja impide el siguiente cobro y el mes ya pagado no se devuelve.</p>
      <p>No hace falta llamar ni escribir. El servicio sigue hasta el final del periodo pagado.</p>

      <h2>7. Tus datos son tuyos</h2>
      <p>
        Tu carta, tus pedidos y los datos de tus clientes son tuyos. Al terminar tienes 30 días para exportarlos; después
        se borran.
      </p>

      <h2>8. Tratamos los datos de tus clientes por tu encargo</h2>
      <p>
        Tú eres el responsable de esos datos y Pedily los trata solo por tu cuenta, según el{" "}
        <Link href={encargo.ruta}>encargo de datos</Link>, con los proveedores que allí se listan, algunos en Estados
        Unidos. No los vendemos ni los usamos para fines propios.
      </p>

      <h2>9. El asistente automático</h2>
      <p>
        Responde a tus clientes con lo que tú cargas y puede equivocarse: antes de cerrar un pedido pide confirmar el
        resumen y el total, y ofrece hablar con una persona. La carta, los precios y los alérgenos los cargas tú.
      </p>

      <h2>10. Hasta dónde respondemos</h2>
      <p>
        Respondemos como máximo por lo que pagaste en los 12 meses anteriores al hecho, salvo dolo o culpa grave, fallas
        en la protección de datos o cuando la ley no permite limitarlo. No respondemos por la comida que vendes ni por tus
        comprobantes.
      </p>

      <h2>11. Cómo cambiamos estas condiciones</h2>
      <p>
        Un cambio de precio se avisa con al menos 30 días y solo se aplica si lo aceptas en el panel; si no, tu plan
        termina al final del periodo pagado, sin penalidad. Tu silencio no cuenta como aceptación.
      </p>

      <h2>12. Ley aplicable y reclamos</h2>
      <p>
        Ley peruana, sin limitar tu derecho a acudir a Indecopi. Puedes reclamar en nuestro Libro de Reclamaciones
        virtual; respondemos en un máximo de 15 días hábiles.
      </p>
      {/* PENDIENTE A-02: jurisdicción. PENDIENTE A-16: dónde está el Libro de Reclamaciones propio (M7-29). */}
      <Pendiente>la jurisdicción y la dirección del Libro de Reclamaciones los fija el abogado.</Pendiente>
    </PaginaLegal>
  );
}
