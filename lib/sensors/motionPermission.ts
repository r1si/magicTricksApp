// Permesso per DeviceMotionEvent. Su iOS 13+ va richiesto dentro un gesto
// utente (il tap "Inizia" del mago); Android/desktop non richiedono nulla.
// L'esito NON va mai mostrato in scena: il pannello segreto lo legge da qui.

export type MotionPermission =
  | "granted"
  | "denied"
  | "unsupported"
  | "not-required";

type RequestableMotionEvent = typeof DeviceMotionEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

let lastOutcome: MotionPermission = "not-required";

/** Ultimo esito noto, per il fallback discreto nel pannello segreto (§2). */
export function getMotionPermissionOutcome(): MotionPermission {
  return lastOutcome;
}

/** Da chiamare SOLO dentro un gesto utente (vincolo iOS). */
export async function requestMotionPermission(): Promise<MotionPermission> {
  if (typeof window === "undefined" || !("DeviceMotionEvent" in window)) {
    lastOutcome = "unsupported";
    return lastOutcome;
  }
  const DME = DeviceMotionEvent as RequestableMotionEvent;
  if (typeof DME.requestPermission !== "function") {
    lastOutcome = "not-required"; // Android/desktop
    return lastOutcome;
  }
  try {
    const state = await DME.requestPermission();
    lastOutcome = state === "granted" ? "granted" : "denied";
  } catch {
    // Richiesta fuori da un gesto utente o negata a livello di sistema.
    lastOutcome = "denied";
  }
  return lastOutcome;
}
