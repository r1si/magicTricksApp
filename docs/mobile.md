# App Android nativa (Capacitor)

La PWA resta il prodotto principale: Capacitor impacchetta l'export statico di
Next.js (`out/`) dentro una WebView nativa. **Il flusso web non cambia**:
`npm run dev`, `npm run build` e Docker funzionano esattamente come prima.

## Architettura in breve

- `next.config.ts` — con `NEXT_PUBLIC_IS_MOBILE=true` passa a
  `output: "export"` + `images.unoptimized`; senza variabile resta
  `output: "standalone"` (web/Docker).
- `capacitor.config.ts` — `appId: r1si.magictrick`, `webDir: "out"`. Il blocco
  `server` (live reload) si attiva solo esportando `CAP_SERVER_URL`.
- Nome app localizzato (Android): default "Magic Tricks"
  (`android/app/src/main/res/values/strings.xml`), italiano "Trucchi di Magia"
  (`values-it/strings.xml`). Su iOS, quando ci sarà, si farà lo stesso con
  `InfoPlist.strings`.
- `android/` — progetto nativo generato da Capacitor. **Va committato** (è la
  prassi Capacitor); `local.properties` e le build sono già gitignorate.
- Il service worker della PWA **non si registra dentro l'app nativa**
  (`ServiceWorkerRegister` controlla `Capacitor.isNativePlatform()`): gli asset
  sono già locali nell'APK, una seconda cache offline darebbe solo pagine
  stantie. Sul web il SW resta identico.

## Script npm

| Script | Cosa fa |
| --- | --- |
| `npm run dev` | Dev server web, invariato |
| `npm run build:mobile` | Export statico in `out/` (env mobile) |
| `npm run mobile:sync` | `build:mobile` + `cap sync android` (bundle dentro l'APK) |
| `npm run mobile:live` | Solo `cap sync android` — da usare con `CAP_SERVER_URL` per il live reload |
| `npm run mobile:apk` | `./gradlew assembleDebug` → APK in `android/app/build/outputs/apk/debug/` |
| `npm run mobile:open` | `cap open android` (funziona solo dove gira Android Studio, vedi sotto) |

## Toolchain in WSL

Installata e configurata:

- **JDK 21** (Temurin) in `~/.local/jdk` — Gradle lo trova via
  `~/.gradle/gradle.properties` (`org.gradle.java.home`), `JAVA_HOME` è in
  `~/.bashrc`.
- **Android SDK** in `~/Android/sdk` (cmdline-tools, platform-tools,
  `platforms;android-36`, `build-tools;36.0.0`) — `ANDROID_HOME` in `~/.bashrc`,
  e `android/local.properties` punta già all'SDK.

Quindi l'APK si builda direttamente da WSL con `npm run mobile:apk`.

## Workflow di debug

### Modalità A — debug web puro (iterazione veloce)

`npm run dev` nel browser, come sempre. Qui gira il mock degli acquisti (tutto
sbloccato) e il SW è disattivo (solo produzione). Nessun cambiamento.

### Modalità B — debug nativo con live reload

L'app sul device/emulatore carica le pagine dal dev server Next in WSL: ogni
modifica al codice si ricarica nell'app senza ribuildare l'APK.

**Sull'emulatore Android (il caso semplice).** L'emulatore raggiunge l'host
Windows come `10.0.2.2`, e WSL2 inoltra di default le porte su localhost di
Windows (localhost forwarding). Quindi:

```bash
# terminale 1 (WSL): dev server
npm run dev

# terminale 2 (WSL): punta la WebView al dev server e sincronizza
CAP_SERVER_URL=http://10.0.2.2:3000 npm run mobile:live
```

Poi lancia l'app dall'emulatore (Run ▶ in Android Studio o reinstalla l'APK).
La WebView carica `http://10.0.2.2:3000` → modifiche a caldo.

**Su device fisico (stessa Wi-Fi).** Il device deve raggiungere il dev server
che vive dentro WSL. Due strade:

1. *Port proxy (funziona sempre).* WSL2 ha una rete NAT propria: il device vede
   solo l'IP LAN di Windows, quindi Windows deve inoltrare la porta verso WSL.
   In PowerShell **amministratore** su Windows:

   ```powershell
   # IP LAN di Windows (es. 192.168.1.50): ipconfig → scheda Wi-Fi
   # IP interno di WSL: wsl hostname -I   (es. 172.29.x.x)
   netsh interface portproxy add v4tov4 listenport=3000 listenaddress=0.0.0.0 connectport=3000 connectaddress=(wsl hostname -I).Trim()
   # apri la porta nel firewall di Windows
   netsh advfirewall firewall add rule name="Next dev 3000" dir=in action=allow protocol=TCP localport=3000
   ```

   Nota: l'IP di WSL **cambia a ogni riavvio di Windows/WSL** → il portproxy va
   aggiornato (`netsh interface portproxy delete ...` + `add`).

2. *Modalità mirrored (Windows 11 22H2+, più comoda).* In
   `C:\Users\<tu>\.wslconfig`:

   ```ini
   [wsl2]
   networkingMode=mirrored
   ```

   poi `wsl --shutdown`. WSL condivide l'IP LAN di Windows: niente portproxy
   (resta solo la regola firewall).

   In entrambi i casi:

   ```bash
   CAP_SERVER_URL=http://<IP-LAN-di-Windows>:3000 npm run mobile:live
   ```

`allowedDevOrigins` in `next.config.ts` copre già `10.0.2.2` e `192.168.*.*`;
se la tua LAN usa un'altra classe (es. `10.0.0.*`) aggiungila lì.

**Per tornare alla modalità "asset dentro l'APK"** (es. per testare l'offline):

```bash
npm run mobile:sync   # senza CAP_SERVER_URL: rimuove server.url e reimpacchetta out/
```

### Debug della WebView (DevTools)

Con l'app in esecuzione (debug build) su emulatore o device con USB debugging:

1. Chrome su **Windows** → `chrome://inspect/#devices`.
2. Compare "Trucchi di Magia" (WebView in `r1si.magictrick`) → **inspect**.
3. DevTools completi: console, network, sorgenti, Application (verifica qui che
   **non** ci siano service worker registrati nel nativo).

Se il device non compare: `adb devices` deve elencarlo **sul lato Windows**
(l'USB è attaccato a Windows; l'adb di WSL non vede l'emulatore/device di
Windows, e va bene così — usa adb/Android Studio su Windows per installare e
Chrome su Windows per ispezionare).

### Build & run

- **Da Android Studio (Windows)** — apri la cartella
  `\\wsl.localhost\Ubuntu\home\eliab\dev\magicTricksApp\android` (File → Open).
  `npx cap open android` da WSL non può aprire l'Android Studio di Windows.
  Run ▶ installa e lancia su emulatore/device.
- **Da WSL** — `npm run mobile:apk` produce
  `android/app/build/outputs/apk/debug/app-debug.apk`; installalo con l'adb di
  Windows (`adb install -r <apk>`) o trascinandolo sull'emulatore.

Ciclo tipico senza live reload: modifichi il codice → `npm run mobile:sync` →
Run ▶ da Android Studio (o `mobile:apk` + install).

## Acquisti in-app (predisposizione, non implementati)

Astrazione in `lib/purchases/`:

- `types.ts` — interfaccia `PurchaseService` + `EntitlementId` (**l'unico posto
  dove si aggiungono nuovi sblocchi**).
- `mock.ts` — attivo su web/`npm run dev`: **tutto sbloccato**, zero store.
- `native.ts` — stub con i `TODO(iap)`: qui si innesterà RevenueCat *oppure*
  cordova-plugin-purchase, senza toccare il resto dell'app.
- `useEntitlements.ts` — hook per la UI:

  ```tsx
  const { has, isLoading } = useEntitlements();
  if (!has("premium")) return <Paywall />;
  ```

Regola: giochi e UI dipendono SOLO da `useEntitlements`/`getPurchaseService()`,
mai da un provider specifico.

## Quando aggiungerai iOS

L'architettura è già pronta, servirà solo:

1. Un **Mac con Xcode** (requisito Apple, non aggirabile da WSL).
2. `npm i @capacitor/ios && npx cap add ios` — stesso `webDir`, stessa config.
3. Gli stessi script con `cap sync ios`; il guard del SW e l'astrazione
   acquisti sono già platform-agnostic (`Capacitor.isNativePlatform()`).
4. Nello stub `native.ts`, il provider IAP scelto dovrà mappare anche i
   prodotti App Store (RevenueCat lo fa dietro la stessa API).
5. `appId` (`r1si.magictrick`) diventerà il bundle id iOS: registralo così
   nell'Apple Developer Program.
