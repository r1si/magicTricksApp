import type { CapacitorConfig } from "@capacitor/cli";

// Live reload nativo (vedi docs/mobile.md): esporta CAP_SERVER_URL prima di
// `npx cap sync android` per far puntare la WebView al dev server Next invece
// che agli asset statici impacchettati. Esempi:
//   - emulatore Android:  CAP_SERVER_URL=http://10.0.2.2:3000
//   - device fisico:      CAP_SERVER_URL=http://<IP-LAN-di-Windows>:3000
// Senza la variabile (default) l'app carica `out/` da dentro l'APK → offline.
const serverUrl = process.env.CAP_SERVER_URL;

const config: CapacitorConfig = {
  appId: "r1si.magictrick",
  // Nome di default (usato alla generazione delle piattaforme). Su Android il
  // nome visibile è localizzato nelle res: values/strings.xml = "Magic Tricks",
  // values-it/strings.xml = "Trucchi di Magia".
  appName: "Magic Tricks",
  webDir: "out",
  // `cleartext` serve solo per il live reload via http; in produzione il blocco
  // server è assente e la WebView usa https://localhost (asset locali).
  ...(serverUrl ? { server: { url: serverUrl, cleartext: true } } : {}),
};

export default config;
