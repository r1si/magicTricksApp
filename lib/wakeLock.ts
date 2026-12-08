// Wake lock dello schermo. Con il telefono a faccia in giù per 20–60 s lo
// schermo non deve MAI spegnersi o bloccarsi (il flip mostrerebbe la lock
// screen). Il lock viene rilasciato dal sistema quando la pagina va in
// background: questo holder lo ri-acquisisce su visibilitychange finché resta
// "tenuto" (held).

export class WakeLockHolder {
  private sentinel: WakeLockSentinel | null = null;
  private held = false;
  private onVisibility = () => {
    if (this.held && document.visibilityState === "visible") {
      void this.acquireSentinel();
    }
  };

  async acquire() {
    if (this.held) return;
    this.held = true;
    document.addEventListener("visibilitychange", this.onVisibility);
    await this.acquireSentinel();
  }

  release() {
    if (!this.held) return;
    this.held = false;
    document.removeEventListener("visibilitychange", this.onVisibility);
    void this.sentinel?.release().catch(() => {});
    this.sentinel = null;
  }

  private async acquireSentinel() {
    if (!("wakeLock" in navigator)) return;
    try {
      this.sentinel = await navigator.wakeLock.request("screen");
    } catch {
      // Negato (risparmio energetico, background): riproverà al prossimo
      // visibilitychange. Nessun errore in scena.
    }
  }
}
