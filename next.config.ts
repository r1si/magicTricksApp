import type { NextConfig } from "next";

// Build mobile (Capacitor): NEXT_PUBLIC_IS_MOBILE=true → export statico in
// `out/` (il webDir di Capacitor) con immagini non ottimizzate, così tutti gli
// asset vivono dentro l'app e funzionano offline. Senza la variabile la config
// resta identica a prima: nessuna regressione su `npm run dev` e su Docker.
const isMobileBuild = process.env.NEXT_PUBLIC_IS_MOBILE === "true";

const nextConfig: NextConfig = {
  // Web/Docker: output ottimizzato per l'immagine di produzione (runner snello).
  // Mobile: export statico (nessun server Node, solo HTML/JS/CSS in `out/`).
  output: isMobileBuild ? "export" : "standalone",
  // L'export statico non ha il server di ottimizzazione immagini di Next.
  // `trailingSlash` esporta ogni route come `<route>/index.html`: il server
  // locale di Capacitor la trova anche su reload/deep link di route annidate
  // (es. /segreti/la-predizione) invece di ricadere su index.html della Home.
  ...(isMobileBuild
    ? { images: { unoptimized: true }, trailingSlash: true }
    : {}),
  // Permette al dev server di servire gli asset /_next/* quando l'app è esposta
  // con hostname diverso da localhost. Solo in sviluppo.
  //   - ngrok: tunnel per il web
  //   - 10.0.2.2: l'emulatore Android raggiunge così l'host (live reload Capacitor)
  //   - 192.168.*.*: device fisico sulla LAN (live reload Capacitor)
  allowedDevOrigins: [
    "*.ngrok-free.app",
    "*.ngrok.app",
    "*.ngrok.io",
    "10.0.2.2",
    "192.168.*.*",
  ],
};

export default nextConfig;
