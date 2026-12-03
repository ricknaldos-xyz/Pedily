"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GA_ID, guardarConsentimiento, leerConsentimiento, type Consentimiento } from "@/lib/medicion";
import { EVENTO_CONSENTIMIENTO } from "./Medicion";

function almacen(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * M8-04: franja que pide permiso para la cookie de medición. Solo existe con
 * `NEXT_PUBLIC_GA_ID` válido. Va en el flujo de la página, bajo la cabecera,
 * para no tapar la barra fija inferior, la burbuja de WhatsApp ni los botones
 * del formulario. La respuesta se guarda en `localStorage`; si está
 * bloqueado, la franja se cierra igual y la medición sigue denegada.
 */
export function AvisoMedicion() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (GA_ID && !leerConsentimiento(almacen())) setVisible(true);
  }, []);

  if (!visible) return null;

  const responder = (valor: Consentimiento) => {
    // Criterio (e): si la respuesta no se puede guardar, se queda en denegado.
    const final: Consentimiento = guardarConsentimiento(almacen(), valor) ? valor : "rechazado";
    window.dispatchEvent(new CustomEvent(EVENTO_CONSENTIMIENTO, { detail: final }));
    setVisible(false);
  };

  return (
    <section
      role="region"
      aria-label="Aviso de medición"
      className="border-b border-tinta/10 bg-chicha-50"
      onKeyDown={(e) => {
        if (e.key === "Escape") responder("rechazado");
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm leading-snug text-sand-800">
          Medimos las visitas a esta página para mejorarla. ¿Nos dejas usar una cookie de medición?{" "}
          <Link href="/legal/privacidad#cookies" className="font-semibold text-chicha-700 underline underline-offset-2">
            Más información
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => responder("rechazado")}
            className="min-h-11 rounded-xl border-2 border-tinta/15 bg-white px-4 text-sm font-semibold text-tinta hover:border-tinta/40"
          >
            No, gracias
          </button>
          <button
            type="button"
            onClick={() => responder("aceptado")}
            className="min-h-11 rounded-xl border-2 border-tinta bg-aji-500 px-4 text-sm font-semibold text-tinta"
          >
            Aceptar
          </button>
        </div>
      </div>
    </section>
  );
}
