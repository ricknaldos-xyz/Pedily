"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  GA_ID,
  eventoDesdeAtributos,
  leerConsentimiento,
  registrar,
  registrarUnaVez,
  type Consentimiento,
} from "@/lib/medicion";

/** Evento de ventana con el que `AvisoMedicion` avisa de la respuesta. */
export const EVENTO_CONSENTIMIENTO = "medicion:consentimiento";

/**
 * Prepara `window.gtag` (cola de `dataLayer`) con el consentimiento denegado
 * y, como el visitante ya aceptó, lo concede. No descarga nada: la etiqueta
 * de Google llega después con `<Script src>`.
 */
function prepararGtag(id: string) {
  if (typeof window.gtag === "function") return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js necesita el objeto `arguments`, no un array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", id);
}

function almacen(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * M8-04: Google Analytics 4 solo si `NEXT_PUBLIC_GA_ID` es válido. Sin la
 * variable no se pinta nada (ni guion ni escuchador).
 *
 * El consentimiento de analítica arranca **denegado** y la etiqueta de Google
 * no se descarga hasta que el visitante pulsa «Aceptar» en `AvisoMedicion`:
 * antes de aceptar no sale ninguna petición a Google. Con «No, gracias» (o con
 * el almacenamiento bloqueado) se queda en denegado y no se crea la cookie.
 */
export function Medicion() {
  const [consentimiento, setConsentimiento] = useState<Consentimiento | null>(null);
  const pathname = usePathname();
  const primeraVista = useRef(true);

  useEffect(() => {
    if (!GA_ID) return;
    setConsentimiento(leerConsentimiento(almacen()));
    const alResponder = (e: Event) => setConsentimiento((e as CustomEvent<Consentimiento>).detail);
    window.addEventListener(EVENTO_CONSENTIMIENTO, alResponder);
    return () => window.removeEventListener(EVENTO_CONSENTIMIENTO, alResponder);
  }, []);

  // Un solo escuchador para los botones de servidor con `data-evento`.
  useEffect(() => {
    if (!GA_ID) return;
    const alClic = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-evento]");
      if (!el) return;
      const ev = eventoDesdeAtributos({ ...el.dataset });
      if (ev) registrar(ev.evento, ev.datos);
    };
    document.addEventListener("click", alClic, { capture: true });
    return () => document.removeEventListener("click", alClic, { capture: true });
  }, []);

  // Visitas en la navegación interna (la primera la cuenta `config`) y precios.
  useEffect(() => {
    if (!GA_ID || consentimiento !== "aceptado") return;
    prepararGtag(GA_ID);
    if (primeraVista.current) {
      primeraVista.current = false;
    } else {
      window.gtag?.("event", "page_view", { page_path: pathname });
    }
    if (pathname === "/precios") registrarUnaVez("ver_precios");
  }, [pathname, consentimiento]);

  if (!GA_ID || consentimiento !== "aceptado") return null;
  return (
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
  );
}
