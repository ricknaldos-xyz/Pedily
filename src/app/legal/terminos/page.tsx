// PENDIENTE DE REVISIÓN LEGAL (M7-03, 2-dic-2026): términos de suscripción
// reescritos como contrato de consumo (R-01) con el borrador del Anexo C.1 del
// plan de la pista 7, reescrito por DF-10 (primer mes pagado al registrarse y sin
// devolución) y DF-04 (sin cobro de alta; apartado que ya cambió M9-02). RUC, domicilio y correo llegan por EMPRESA (D7-03). Nada se
// firma ni se cobra con este texto hasta que lo revise el abogado (A-02,
// D7-01). Cada hueco lleva su comentario PENDIENTE A-nn o B-nn.
import Link from "next/link";
import { PaginaLegal, Pendiente } from "@/components/pagina/PaginaLegal";
import { CONTACT_EMAIL, EMPRESA, FUNDADORES } from "@/lib/site";
import { DOCUMENTOS_LEGALES, RUTA_CONTRATO, textoActualizado } from "@/lib/legal";

export const metadata = {
  title: "Términos de suscripción | Pedily",
  description: "Términos de suscripción de Pedily: pago, renovación, baja, datos y responsabilidad.",
};

function Contacto() {
  return CONTACT_EMAIL ? (
    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
  ) : (
    <a href="/contacto">nuestra página de contacto</a>
  );
}

export default function TerminosPage() {
  const encargo = DOCUMENTOS_LEGALES.encargo;
  return (
    <PaginaLegal titulo="Términos de suscripción" actualizado={textoActualizado("terminos")} ruta={DOCUMENTOS_LEGALES.terminos.ruta}>
      <p>
        Estos términos regulan tu suscripción a Pedily. Están escritos para que se entiendan; hay un{" "}
        <Link href={RUTA_CONTRATO}>resumen en una página</Link>. El{" "}
        <Link href={encargo.ruta}>encargo de tratamiento de datos</Link> es parte de estos términos.
      </p>

      <h2>1. Partes</h2>
      <p>
        El servicio lo presta {EMPRESA.razonSocial}
        {EMPRESA.ruc && <>, RUC {EMPRESA.ruc}</>}
        {EMPRESA.domicilioFiscal && <>, con domicilio en {EMPRESA.domicilioFiscal}</>}, empresa peruana, en adelante
        «Pedily». Lo contrata quien se registra en nombre del restaurante, en adelante «el Cliente». Quien acepta declara
        tener facultades para obligar al restaurante.
      </p>

      <h2>2. Qué es Pedily y qué incluye tu plan</h2>
      <p>
        Pedily es un servicio en línea que permite a negocios de comida vender por sus propios canales (tienda web,
        asistente de pedidos por WhatsApp, kiosko de autoservicio y QR de mesa) y gestionar sus pedidos, cobros y
        comprobantes. Tu plan incluye lo que se publica para él en la <Link href="/precios">página de precios</Link> el día
        que contratas, más los complementos que sumes.
      </p>
      <p>
        Los planes con asistente incluyen un cupo mensual de conversaciones; te decimos cuál según tu volumen.
      </p>
      {/* PENDIENTE A-02: qué pasa al llegar al cupo de conversaciones y cómo se contrata una ampliación; el Anexo C no lo trae. */}
      <Pendiente>qué pasa al llegar al cupo de conversaciones y cómo se amplía.</Pendiente>

      <h2>3. Tu cuenta</h2>
      <p>
        Eres responsable de mantener tu contraseña segura y de lo que pase en tu cuenta. Si sospechas que alguien entró sin
        permiso, avísanos de inmediato.
      </p>

      <h2>4. Primer pago al registrarte</h2>
      <p>
        Al registrarte eliges tu plan y pagas con tarjeta el primer periodo, al precio con IGV de ese plan, solo si marcaste
        la casilla de autorización de cobro. Tu tienda se crea cuando el pago se confirma; si el pago no se aprueba, no se
        crea nada y no se te cobra nada.
      </p>

      <h2>5. Cobro recurrente y renovación</h2>
      <p>
        Al marcar la casilla de autorización, autorizas expresamente a Pedily a cobrar en tu tarjeta el precio con IGV de
        tu plan cada mes o cada año, según elegiste, hasta que te des de baja. El plan se renueva por periodos iguales solo
        porque tú lo autorizaste, y puedes detener la renovación en cualquier momento antes de la fecha de cobro. Pedily no
        renueva el contrato sin esa autorización, ni la mantiene si la retiras.
      </p>
      <p>
        Pedily no cobra comisión por pedido ni al restaurante ni a sus clientes. Lo que cobran otros proveedores (Culqi,
        Nubefact, Meta por los mensajes de WhatsApp) lo pagas directamente a cada uno, según sus propias tarifas.
      </p>
      {/* PENDIENTE B-01 B-02 B-03: IGV, código y umbral de la detracción de la factura de la suscripción (contador). */}
      <Pendiente>cómo se aplica la detracción a la factura de tu suscripción lo confirma el contador.</Pendiente>

      <h2>6. Aviso antes de cada renovación</h2>
      <ul>
        <li>Plan mensual: te avisamos 3 días antes de cada cobro.</li>
        <li>Plan anual: te avisamos 30 días y 7 días antes de la renovación.</li>
      </ul>
      <p>Cada aviso dice el monto, la fecha y cómo darte de baja, con un enlace directo.</p>

      <h2>7. Baja</h2>
      <p>No hay cobro de alta ni permanencia: pagas mes a mes y te das de baja cuando quieras desde «Mi plan»; la baja impide el siguiente cobro y el mes ya pagado no se devuelve.</p>
      <p>
        Te das de baja desde «Mi plan», en el panel, con el mismo medio con el que contrataste. No hace falta llamar ni
        escribir. La baja surte efecto al final del periodo ya pagado, y hasta entonces el servicio sigue funcionando. No
        hacemos cobros posteriores a la baja.
      </p>
      {FUNDADORES.activo && (
        <p>
          Los restaurantes del programa de fundadores (los primeros {FUNDADORES.cupos}) tienen su precio congelado{" "}
          {FUNDADORES.mesesPrecioCongelado} meses desde el alta.
        </p>
      )}

      <h2>8. Sin devolución del periodo pagado</h2>
      <p>
        La baja impide el siguiente cobro; el mes ya pagado no se devuelve. El plan anual sigue el apartado 9.
      </p>

      <h2>9. Plan anual: devolución</h2>
      <p>
        Si te das de baja de un plan anual, te devolvemos el importe de los meses completos que aún no han empezado,
        calculado a la tarifa mensual vigente del mismo plan. Si esa cuenta da negativo, no hay devolución ni cobro
        adicional. La devolución se documenta con nota de crédito.
      </p>

      <h2>10. Cambio de precio</h2>
      <p>
        Si queremos cambiar el precio de tu plan, te avisaremos con al menos 30 días de anticipación. El nuevo precio solo
        se aplica si lo aceptas expresamente en el panel. Si no lo aceptas, tu plan termina al final del periodo pagado, sin
        penalidad, y puedes exportar tus datos. Tu silencio no cuenta como aceptación. Los precios congelados de fundadores
        se respetan durante el plazo ofrecido.
      </p>

      <h2>11. Falta de pago y suspensión</h2>
      <ul>
        <li>
          Si un cobro falla, te avisamos el mismo día y reintentamos durante 7 días calendario. Puedes actualizar tu tarjeta
          desde el panel.
        </li>
        <li>
          Si al final de esos 7 días el pago sigue pendiente, te avisamos con 48 horas de anticipación antes de suspender.
        </li>
        <li>
          Durante la suspensión, tu tienda deja de recibir pedidos nuevos y muestra un aviso neutral. Los pedidos ya pagados
          por tus clientes se pueden completar. Mantienes acceso de lectura al panel y a la exportación de tus datos.
        </li>
        <li>
          Si la deuda sigue 30 días después de la suspensión, el contrato termina y se aplica el apartado 19 (fin del
          servicio y destino de los datos).
        </li>
      </ul>
      {/* PENDIENTE A-13: regla de impago de M7-16 (aún sin hacer) y plazo de reactivación tras pagar, que el Anexo C deja entre corchetes. */}
      <Pendiente>en cuánto tiempo se reactiva el servicio después de pagar; la regla de impago la valida el abogado.</Pendiente>

      <h2>12. Lo que Pedily no hace</h2>
      <ul>
        <li>
          Pedily no recibe ni administra el dinero de tus ventas. Cada pago de tus clientes va a tu propia cuenta con tu
          pasarela (Culqi, Izipay u otra), con la que tienes tu propio contrato.
        </li>
        <li>
          Los contracargos son entre tú y tu pasarela, y Pedily te da los datos del pedido para disputarlos.
        </li>
        <li>Los comprobantes de tus ventas los emites tú, con tu RUC.</li>
        <li>La carta, los precios, los alérgenos y las promociones los cargas tú.</li>
      </ul>
      {/* PENDIENTE A-24: cláusula de alérgenos. PENDIENTE A-28: cláusula de contracargos. */}

      <h2>13. Asistente con inteligencia artificial</h2>
      <p>
        El asistente responde a tus clientes con la información que tú cargas y puede equivocarse. Para cerrar un pedido,
        siempre pide al cliente que confirme el resumen y el total, y ofrece hablar con una persona. Las conversaciones se
        procesan con proveedores en Estados Unidos listados en el <Link href={encargo.ruta}>encargo de datos</Link>. Pedily
        no usa tus datos ni los de tus clientes para entrenar modelos propios.
      </p>
      {/* PENDIENTE A-09: el Anexo C pide verificar en los términos de cada proveedor que tampoco entrenan con estos datos. Anthropic y OpenAI lo dicen para su API; Meta, sin dato (N/legal/encargo/terminos-de-proveedores.md). */}
      <Pendiente>que ningún proveedor use estos datos para entrenar modelos se confirma en las condiciones de cada uno.</Pendiente>

      <h2>14. Tus datos y los de tus clientes</h2>
      <p>
        Mantienes la propiedad de todo el contenido que subes (fotos, descripciones, precios). Nos das permiso para
        mostrarlo en tu tienda y procesarlo para que el sistema funcione.
      </p>
      <p>
        Los datos de tus clientes son tuyos: tú eres el responsable y Pedily los trata solo por tu encargo, según el{" "}
        <Link href={encargo.ruta}>encargo de tratamiento de datos</Link>. Consulta también nuestra{" "}
        <Link href={DOCUMENTOS_LEGALES.privacidad.ruta}>política de privacidad</Link>.
      </p>

      <h2>15. Uso aceptable</h2>
      <p>Te comprometes a:</p>
      <ul>
        <li>Usar Pedily solo para fines legales.</li>
        <li>No vender productos prohibidos o regulados sin permiso.</li>
        <li>Mantener la información de tu negocio actualizada.</li>
        <li>No intentar vulnerar, sobrecargar o dañar la plataforma.</li>
        <li>No usar WhatsApp para enviar spam ni mensajes no solicitados.</li>
      </ul>

      <h2>16. Servicios de terceros</h2>
      <p>
        Pedily se conecta con servicios de terceros como Culqi, WhatsApp (Meta), Nubefact, Google Maps y PedidosYa. Cada uno
        tiene sus propios términos, que debes aceptar con ellos. No somos responsables de fallas o cambios en esos
        servicios.
      </p>

      <h2>17. Disponibilidad y compensación</h2>
      <p>
        Trabajamos para que Pedily funcione todo el tiempo, pero puede haber mantenimientos programados o caídas
        inesperadas. Te avisaremos cuando sea posible.
      </p>
      {/* PENDIENTE A-31: crédito por indisponibilidad con tope (M7-31, aún sin hacer; DD-09). Sin porcentaje hasta tener la medición. */}
      <Pendiente>la regla de crédito en tu cuota si el servicio se cae.</Pendiente>

      <h2>18. Responsabilidad</h2>
      <p>
        La responsabilidad total de Pedily por daños derivados del servicio se limita al monto que pagaste en los 12 meses
        anteriores al hecho. Esta limitación no se aplica:
      </p>
      <ul>
        <li>a daños causados por dolo o culpa grave de Pedily;</li>
        <li>a incumplimientos de Pedily en la protección de datos personales;</li>
        <li>
          ni en los casos en que la ley no permite limitar la responsabilidad, en especial si calificas como consumidor
          según el artículo IV.1.2 del Código de Protección y Defensa del Consumidor.
        </li>
      </ul>
      <p>
        Pedily no responde por la comida vendida, los comprobantes que emites ni las cuentas de terceros que son tuyas.
      </p>

      <h2>19. Fin del servicio y destino de los datos</h2>
      <p>Cuando termina el servicio:</p>
      <ul>
        <li>Tu tienda deja de estar disponible.</li>
        <li>Tienes 30 días para exportar tus datos; después se borran, como dice el encargo de datos.</li>
      </ul>
      <p>También podemos terminar el servicio si incumples estos términos, con aviso previo salvo casos graves.</p>
      {/* PENDIENTE A-12: qué se conserva y cuánto tiempo, y el certificado de destrucción. */}

      <h2>20. Continuidad</h2>
      {/* PENDIENTE A-23: cláusula de continuidad si la empresa cesa (M7-33); el Anexo C no la trae. */}
      <Pendiente>qué pasa con tu servicio y tus datos si Pedily deja de operar.</Pendiente>

      <h2>21. Cambios en estos términos</h2>
      <p>
        Podemos actualizar estos términos. Te avisaremos por correo con al menos 15 días de anticipación. Un cambio de
        precio sigue el apartado 10.
      </p>
      {/* PENDIENTE A-08: cómo se acepta una versión nueva (M7-24); se quitó «si sigues usando Pedily aceptas», que choca con «tu silencio no cuenta como aceptación». */}
      <Pendiente>cómo aceptas una versión nueva de estos términos.</Pendiente>

      <h2>22. Reclamos</h2>
      <p>
        Puedes presentar un reclamo en nuestro Libro de Reclamaciones virtual. Respondemos en un máximo de 15 días hábiles.
      </p>
      {/* PENDIENTE A-16: dirección del Libro de Reclamaciones propio (M7-29). */}
      <Pendiente>la dirección del Libro de Reclamaciones.</Pendiente>

      <h2>23. Ley aplicable</h2>
      <p>Estos términos se rigen por la ley peruana, sin limitar tu derecho a acudir a Indecopi.</p>
      {/* PENDIENTE A-02: jurisdicción; el Anexo C la deja al abogado. Se quitó «tribunales de Lima». */}
      <Pendiente>la jurisdicción la define el abogado.</Pendiente>

      <h2>24. Contacto</h2>
      <p>
        Si tienes dudas sobre estos términos, escríbenos a través de <Contacto />.
      </p>
    </PaginaLegal>
  );
}
