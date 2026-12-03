import { ExternalLink } from "lucide-react";
import { Encabezado } from "@/components/ui/Encabezado";
import { COSTOS_APARTE } from "@/lib/planes";

const DOMINIO = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** Lo que el restaurante paga aparte, directo a cada proveedor, con su fuente. */
export function CostosAparte() {
  return (
    <section id="pagas-aparte" aria-labelledby="t-aparte" className="scroll-mt-16 bg-tinta py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Encabezado
          oscuro
          id="t-aparte"
          etiqueta="Lo que pagas aparte"
          titulo="Lo que cobra cada proveedor, directo a él"
          bajada="Pedily nunca toca tu dinero ni le suma nada a estas tarifas. Son los precios públicos de cada proveedor, leídos en noviembre de 2026; pueden cambiar, así que te dejamos el enlace a su tarifa."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {COSTOS_APARTE.map((c) => (
            <li key={c.proveedor} className="flex flex-col rounded-2xl border border-white/15 p-5 sm:p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-aji-400">{c.proveedor}</p>
              <p className="mt-3 font-display text-xl font-bold leading-snug">{c.precio}</p>
              <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-chicha-100">{c.que}</p>
              <a
                href={c.fuente}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-semibold text-aji-400 underline underline-offset-2"
              >
                Su tarifa en {DOMINIO(c.fuente)} <ExternalLink aria-hidden className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-chicha-100">
          El equipo del kiosko (la pantalla y, si quieres ticket impreso, una impresora térmica con una PC con Windows, o una Star o Epson con impresión en la nube, sin PC) lo compras tú.
          Sin asistente de WhatsApp no pagas nada a Meta.
        </p>
      </div>
    </section>
  );
}
