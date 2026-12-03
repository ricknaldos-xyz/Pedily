// PENDIENTE DE REVISIÓN LEGAL (M7-03, 2-dic-2026): contrato de encargo de
// tratamiento (Ley 29733 y DS 016-2024-JUS, arts. 28 a 36; R-10), con el
// borrador del Anexo C.2 del plan de la pista 7 y la lista de subencargados de
// M7-02 (`pedily/_notas/legal/subencargados.md`). Lo revisa el abogado (A-03,
// A-04, D7-01). Cada hueco lleva su comentario PENDIENTE A-nn.
import Link from "next/link";
import { PaginaLegal, Pendiente } from "@/components/pagina/PaginaLegal";
import { DOCUMENTOS_LEGALES, SUBENCARGADOS, textoActualizado } from "@/lib/legal";
import { EMPRESA } from "@/lib/site";

export const metadata = {
  title: "Encargo de tratamiento de datos | Pedily",
  description: "Cómo trata Pedily los datos de los clientes de tu restaurante, por tu encargo y con qué proveedores.",
};

export default function EncargoDeDatosPage() {
  return (
    <PaginaLegal
      titulo="Encargo de tratamiento de datos"
      actualizado={textoActualizado("encargo")}
      ruta={DOCUMENTOS_LEGALES.encargo.ruta}
    >
      <p>
        Este encargo es parte de los <Link href={DOCUMENTOS_LEGALES.terminos.ruta}>términos de suscripción</Link> entre{" "}
        {EMPRESA.razonSocial} («Pedily») y el restaurante que contrata («el Cliente»).
      </p>

      <h2>1. Objeto y roles</h2>
      <p>
        El Cliente es el titular del banco de datos de sus clientes y el responsable de su tratamiento. Pedily lo trata
        solo por cuenta y orden del Cliente, como encargado, conforme a la Ley 29733 y al DS 016-2024-JUS.
      </p>

      <h2>2. Datos, titulares y finalidades</h2>
      <ul>
        <li>
          <strong>Titulares:</strong> comensales y usuarios de la tienda, del kiosko y del asistente.
        </li>
        <li>
          <strong>Datos:</strong> nombre, teléfono, correo, dirección de entrega, historial de pedidos y pagos (sin datos
          completos de tarjeta), conversaciones con el asistente y preferencias de comunicación.
        </li>
        <li>
          <strong>Finalidades:</strong> tomar, cobrar mediante la pasarela del Cliente y entregar pedidos; emitir
          comprobantes; atención al cliente; programas de fidelización y comunicaciones comerciales solo con el
          consentimiento que el Cliente obtenga y Pedily registre.
        </li>
      </ul>
      {/* PENDIENTE A-03: el producto también trata DNI o RUC, datos del Libro de Reclamaciones (incluido el tutor de un menor) y alergias declaradas (N/legal/encargo/hechos-del-producto.md); el Anexo C.2 no los nombra. */}
      <Pendiente>si la lista de datos debe nombrar también el documento de identidad, los datos del Libro de Reclamaciones y las alergias declaradas.</Pendiente>

      <h2>3. Instrucciones</h2>
      <p>
        Pedily trata los datos solo según este contrato y las configuraciones que el Cliente elige en el panel. Esas
        configuraciones cuentan como instrucciones documentadas. Pedily no usa los datos para fines propios, no los vende
        ni los cede, y no los combina con datos de otros clientes, salvo en estadísticas disociadas que no permitan
        identificar a nadie ni al Cliente.
      </p>

      <h2>4. Confidencialidad</h2>
      <p>
        El personal de Pedily con acceso está obligado por escrito a guardar confidencialidad, también después de terminar
        su relación con Pedily.
      </p>

      <h2>5. Seguridad</h2>
      <p>Pedily aplica medidas técnicas y organizativas adecuadas, como mínimo:</p>
      <ul>
        <li>
          Separación lógica de los datos de cada cliente en la base compartida, con controles que impiden el acceso cruzado,
          probados de forma periódica.
        </li>
        <li>Cifrado en tránsito.</li>
        <li>Control y revisión periódica de accesos y privilegios.</li>
        <li>Copias de seguridad.</li>
        <li>Registro de accesos administrativos.</li>
      </ul>
      <p>
        Pedily describe estas medidas en su documento de seguridad y las pone a disposición del Cliente cuando las pida.
      </p>
      {/* PENDIENTE A-20 A-38: documento de seguridad y base compartida (DF-08; hoy cada restaurante tiene su propia instalación). */}

      <h2>6. Incidentes</h2>
      <p>
        Pedily informa al Cliente de forma inmediata, y en todo caso dentro de un día desde que lo conoce, de cualquier
        incidente que afecte los datos del Cliente. El aviso incluye la naturaleza del incidente, los tipos de datos, el
        número aproximado de titulares, las posibles consecuencias, las medidas adoptadas y un punto de contacto. Con esa
        información el Cliente puede notificar a la ANPD y al Centro Nacional de Seguridad Digital dentro de las 48 horas
        que le exige el artículo 34 del reglamento. Pedily colabora con esa notificación y con la comunicación a los
        titulares.
      </p>
      {/* PENDIENTE A-19: el Anexo C.2 fija el plazo en horas; aquí se escribe «dentro de un día» porque el guardián de promesas (L-09) no admite esa cifra en la landing. El abogado elige la redacción. */}

      <h2>7. Subencargados</h2>
      <p>
        El Cliente autoriza a Pedily a usar los subencargados del anexo 1. Pedily avisa con al menos 15 días de
        anticipación de cualquier subencargado nuevo o cambiado. El Cliente puede oponerse y, si la oposición impide
        prestar el servicio, terminar el contrato sin penalidad. Pedily impone a cada subencargado obligaciones
        equivalentes a estas y responde por ellos.
      </p>

      <h2>8. Flujo transfronterizo</h2>
      <p>
        Algunos subencargados están en Estados Unidos. Pedily mantiene con cada uno garantías contractuales equivalentes a
        las cláusulas modelo aprobadas por la RD 0074-2022-JUS/DGTAIPD. El Cliente declara este flujo al inscribir su
        banco de datos, y Pedily le entrega el texto para hacerlo.
      </p>
      {/* PENDIENTE A-04: garantía de cada proveedor; los acuerdos de tratamiento (R-14) aún no están firmados ni archivados. */}

      <h2>9. Derechos de los titulares</h2>
      <p>
        Si un titular presenta ante Pedily una solicitud de información, acceso, rectificación, cancelación, oposición o
        portabilidad, Pedily la traslada al Cliente el mismo día hábil, y como máximo en 3 días hábiles, y avisa al
        titular. Pedily da al Cliente las herramientas del panel para exportar y anonimizar, de modo que pueda responder en
        8, 20 o 10 días hábiles según el derecho. Las bajas de comunicaciones comerciales se aplican de inmediato.
      </p>
      {/* PENDIENTE A-06: plazos ARCO y si son hábiles. */}

      <h2>10. Fin del encargo</h2>
      <p>
        Al terminar el contrato, el Cliente tiene 30 días para exportar sus datos en formato abierto. Después, Pedily los
        suprime, incluidas las copias de seguridad dentro de su ciclo de rotación, y entrega un certificado de destrucción.
        Los datos que una norma obligue a conservar, como los comprobantes, se entregan al Cliente para que él los
        conserve. Pedily no conserva datos más de 2 años desde el fin del último encargo.
      </p>
      {/* PENDIENTE A-12: el Anexo C.2 deja entre corchetes los 30 días y los días del ciclo de rotación de las copias. */}
      <Pendiente>cuántos días dura el ciclo de rotación de las copias de seguridad.</Pendiente>

      <h2>11. Auditoría</h2>
      <p>
        Pedily pone a disposición del Cliente la información necesaria para demostrar el cumplimiento, una vez al año o
        tras un incidente, mediante cuestionario o informe. La auditoría presencial se hace a costo del Cliente y con aviso
        de 30 días.
      </p>

      <h2>12. Obligaciones del Cliente</h2>
      <p>El Cliente:</p>
      <ul>
        <li>inscribe su banco de datos ante la ANPD;</li>
        <li>publica su política de privacidad (Pedily le da una plantilla);</li>
        <li>
          obtiene los consentimientos que le correspondan, sobre todo el de comunicaciones comerciales según la Ley 32323;
        </li>
        <li>no importa listas sin prueba de consentimiento;</li>
        <li>tiene su documento de seguridad.</li>
      </ul>

      <h2>Anexo 1. Subencargados</h2>
      <p>
        Proveedores que reciben datos de los clientes del restaurante, con su país. Los que dicen «si el restaurante…» solo
        reciben datos cuando ese servicio está en uso.
      </p>
      {/* PENDIENTE A-04: columna «garantía» de cada proveedor (acuerdo de tratamiento y cláusulas modelo). */}
      <ul>
        {SUBENCARGADOS.map((s) => (
          <li key={s.nombre}>
            <strong>{s.nombre}</strong> · {s.pais}. {s.recibe}
            {s.cuando && <> {s.cuando}</>}
          </li>
        ))}
      </ul>
      <Pendiente>la garantía de cada transferencia (acuerdo de tratamiento de cada proveedor).</Pendiente>
    </PaginaLegal>
  );
}
