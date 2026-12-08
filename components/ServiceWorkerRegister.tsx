"use client";

import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";

/**
 * Registra il service worker dopo il load. Attivo solo in produzione: in
 * sviluppo il SW interferirebbe con l'hot reload.
 *
 * Dentro l'app nativa (Capacitor) il SW non serve: gli asset sono già locali
 * nell'APK e una seconda cache offline creerebbe solo pagine stantie e doppioni.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (Capacitor.isNativePlatform()) return;
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Registrazione fallita: l'app resta utilizzabile online.
      });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });

    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
