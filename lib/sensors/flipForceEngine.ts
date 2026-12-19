// Sensor Engine per il gesto di "flip" — libreria riutilizzabile (specs Flip
// Force §3). Legge l'accelerometro (accelerationIncludingGravity), calibra a
// runtime il riferimento "faccia in giù" e latcha la direzione del sollevamento
// al primo superamento di soglia. Nessuna dipendenza da React: il gioco e il
// pannello segreto la consumano via callback.
//
// Macchina a stati:
//   ARMED ──(faccia in giù e fermo ≥ faceDownMs; calibra gRef)──▶ FACE_DOWN
//   FACE_DOWN ──(tilt > latchDeg; direzione LATCHED, immutabile)──▶ LIFTING
//   LIFTING ──(schermo verso l'alto stabile ≥ faceUpMs)──▶ DONE (onReveal)
//   LIFTING ──(riposato: di nuovo faccia in giù e fermo)──▶ FACE_DOWN (ri-armo)

import {
  angleBetween,
  dot,
  magnitude,
  norm,
  toDeg,
  toRad,
  vec3,
  type Vec3,
} from "./vec";

/** Primo bordo del telefono che si stacca dal tavolo. */
export type FlipDirection = "TOP" | "RIGHT" | "BOTTOM" | "LEFT";

export type EngineState = "ARMED" | "FACE_DOWN" | "LIFTING" | "DONE";

export type FlipResult = {
  /** `null` = sollevamento ambiguo (diagonale/verticale) → out di default. */
  direction: FlipDirection | null;
  /** Un dito era sullo schermo al momento del latch (seleziona il set B). */
  touch: boolean;
};

export type FlipEngineConfig = {
  /** Coefficiente del passa-basso esponenziale (≈0.85 a 60 Hz). */
  alpha: number;
  /** Soglia di latch della direzione, in gradi (10–25). */
  latchDeg: number;
  /** Millisecondi di stabilità richiesti per entrare in FACE_DOWN. */
  faceDownMs: number;
  /** Millisecondi di stabilità a faccia in su prima del reveal. */
  faceUpMs: number;
  /** Tolleranza sul modulo della gravità (telefono non in accelerazione). */
  gravityTol: number;
  /** Dot con gRef sopra cui si è "faccia in giù" (ri-armo). */
  faceDownDot: number;
  /** Dot con gRef sotto cui si è "faccia in su" (reveal). */
  faceUpDot: number;
  /** Escursione massima (m/s²) nella finestra di quiete per dire "fermo". */
  stillTol: number;
  /** Ampiezza della finestra di quiete, ms. */
  stillWindowMs: number;
  /** Zona morta diagonale: |dx| e |dy| entro questo rapporto = ambiguo. */
  ambiguousRatio: number;
  /** Attesa massima perché un gesto ambiguo si definisca (strategia "wait"). */
  ambiguousGraceMs: number;
  /** Gesto che resta ambiguo: "wait" ricampiona, "default" latcha subito null. */
  ambiguousStrategy: "wait" | "default";
  /** Rimappatura assi per coprire le differenze di piattaforma (§3.4). */
  invertX: boolean;
  invertY: boolean;
};

export const DEFAULT_ENGINE_CONFIG: FlipEngineConfig = {
  alpha: 0.85,
  latchDeg: 15,
  faceDownMs: 800,
  faceUpMs: 300,
  gravityTol: 1.5,
  faceDownDot: 0.95,
  faceUpDot: -0.7,
  stillTol: 0.9,
  stillWindowMs: 500,
  ambiguousRatio: 0.25,
  ambiguousGraceMs: 50,
  ambiguousStrategy: "wait",
  invertX: false,
  invertY: false,
};

/** Un campione dell'accelerometro nel frame del dispositivo, t in ms. */
export type MotionSample = { x: number; y: number; z: number; t: number };

/** Fotografia live del motore, per il debug overlay del pannello segreto. */
export type EngineSnapshot = {
  state: EngineState;
  g: Vec3;
  tiltDeg: number;
  still: boolean;
  touch: boolean;
  latched: FlipResult | null;
};

export type FlipEngineCallbacks = {
  onReveal: (result: FlipResult) => void;
  onStateChange?: (state: EngineState) => void;
  onTelemetry?: (snapshot: EngineSnapshot) => void;
};

const G = 9.81;

/**
 * Quadrante dominante della deviazione planare della gravità (§3.4).
 * Convenzione di default verificabile/invertibile dal pannello segreto.
 */
export function latchDirection(dx: number, dy: number): FlipDirection {
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? "RIGHT" : "LEFT";
  }
  return dy > 0 ? "TOP" : "BOTTOM";
}

/** |dx| e |dy| troppo vicini (diagonale) o entrambi trascurabili (verticale). */
export function isAmbiguous(dx: number, dy: number, ratio: number): boolean {
  const hi = Math.max(Math.abs(dx), Math.abs(dy));
  const lo = Math.min(Math.abs(dx), Math.abs(dy));
  if (hi < 1e-6) return true;
  return lo > hi * (1 - ratio);
}

export class FlipForceEngine {
  private config: FlipEngineConfig;
  private readonly cb: FlipEngineCallbacks;

  private state: EngineState = "ARMED";
  /** Gravità filtrata (passa-basso); null finché non arriva il primo campione. */
  private g: Vec3 | null = null;
  /** Riferimento "faccia in giù" calibrato quando il telefono si posa. */
  private gRef: Vec3 | null = null;
  private latched: FlipResult | null = null;
  private touchActive = false;
  /**
   * Segno di g.z del primo campione "schermo circa parallelo al tavolo" visto
   * in ARMED. All'armo il mago sta guardando lo schermo, quindi è il segno di
   * "faccia in su" su questa piattaforma (Android e iOS lo hanno opposto).
   * La calibrazione FACE_DOWN accetta solo il segno opposto: un telefono
   * fermo a schermo in su non viene mai scambiato per "a faccia in giù".
   */
  private upSign: number | null = null;

  /** Finestra di quiete: campioni filtrati recenti, per la varianza (§3.3). */
  private window: MotionSample[] = [];
  private faceDownSince: number | null = null;
  private faceUpSince: number | null = null;
  private ambiguousSince: number | null = null;

  private motionHandler: ((e: DeviceMotionEvent) => void) | null = null;
  private touchStartHandler: (() => void) | null = null;
  private touchEndHandler: ((e: TouchEvent) => void) | null = null;

  constructor(cb: FlipEngineCallbacks, config?: Partial<FlipEngineConfig>) {
    this.cb = cb;
    this.config = { ...DEFAULT_ENGINE_CONFIG, ...config };
  }

  /** Aggiorna le soglie a caldo (slider del pannello segreto). */
  updateConfig(patch: Partial<FlipEngineConfig>) {
    this.config = { ...this.config, ...patch };
  }

  getState(): EngineState {
    return this.state;
  }

  /** Dito a contatto con lo schermo: selettore del set B di out (§3.6). */
  setTouchActive(active: boolean) {
    this.touchActive = active;
  }

  /** Riporta il motore in ARMED (nuova esecuzione o abort d'emergenza). */
  reset() {
    this.setState("ARMED");
    this.g = null;
    this.gRef = null;
    this.latched = null;
    this.upSign = null;
    this.window = [];
    this.faceDownSince = null;
    this.faceUpSince = null;
    this.ambiguousSince = null;
  }

  /** Aggancia i listener DOM. In ambienti senza sensori resta silente (§5.4). */
  start() {
    if (typeof window === "undefined" || this.motionHandler) return;
    this.motionHandler = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity;
      if (!a || a.x === null || a.y === null || a.z === null) return;
      this.feed({
        x: a.x,
        y: a.y,
        z: a.z,
        t: e.timeStamp || performance.now(),
      });
    };
    this.touchStartHandler = () => this.setTouchActive(true);
    this.touchEndHandler = (e: TouchEvent) =>
      this.setTouchActive(e.touches.length > 0);
    window.addEventListener("devicemotion", this.motionHandler);
    window.addEventListener("touchstart", this.touchStartHandler, {
      passive: true,
    });
    window.addEventListener("touchend", this.touchEndHandler, {
      passive: true,
    });
    window.addEventListener("touchcancel", this.touchEndHandler, {
      passive: true,
    });
  }

  stop() {
    if (typeof window === "undefined") return;
    if (this.motionHandler)
      window.removeEventListener("devicemotion", this.motionHandler);
    if (this.touchStartHandler)
      window.removeEventListener("touchstart", this.touchStartHandler);
    if (this.touchEndHandler) {
      window.removeEventListener("touchend", this.touchEndHandler);
      window.removeEventListener("touchcancel", this.touchEndHandler);
    }
    this.motionHandler = null;
    this.touchStartHandler = null;
    this.touchEndHandler = null;
  }

  /**
   * Un campione dell'accelerometro. Separato dal listener DOM così il motore è
   * testabile con serie sintetiche ed è indipendente dal frame rate.
   */
  feed(sample: MotionSample) {
    const A = this.config.alpha;
    if (!this.g) {
      // Primo campione: inizializza il filtro sul valore reale (no warm-up da 0).
      this.g = vec3(sample.x, sample.y, sample.z);
    } else {
      this.g = {
        x: A * this.g.x + (1 - A) * sample.x,
        y: A * this.g.y + (1 - A) * sample.y,
        z: A * this.g.z + (1 - A) * sample.z,
      };
    }
    this.pushWindow({ ...this.g, t: sample.t });

    switch (this.state) {
      case "ARMED":
        this.checkFaceDown(sample.t);
        break;
      case "FACE_DOWN":
        this.checkLift(sample.t);
        break;
      case "LIFTING":
        this.checkFaceUp(sample.t);
        break;
      case "DONE":
        break;
    }

    this.cb.onTelemetry?.(this.snapshot());
  }

  snapshot(): EngineSnapshot {
    const g = this.g ?? vec3();
    return {
      state: this.state,
      g,
      tiltDeg: this.gRef ? toDeg(angleBetween(g, this.gRef)) : 0,
      still: this.isStill(this.config.stillWindowMs),
      touch: this.touchActive,
      latched: this.latched,
    };
  }

  // --- Stati -----------------------------------------------------------------

  /**
   * ARMED → FACE_DOWN: modulo ≈ g (non accelera), asse Z dominante (schermo
   * parallelo al tavolo, qualunque sia il segno della piattaforma) e fermo per
   * faceDownMs continuativi, con lo schermo girato rispetto a come era
   * all'armo (vedi upSign). Al passaggio calibra gRef sul valore corrente:
   * tutto il resto si misura come deviazione da questo riferimento (§3.1).
   */
  private checkFaceDown(t: number) {
    const g = this.g!;
    const mag = magnitude(g);
    const zSign = Math.sign(g.z);
    if (this.upSign === null && Math.abs(g.z) > 0.5 * mag && zSign !== 0) {
      this.upSign = zSign;
    }
    const flat =
      this.upSign !== null &&
      zSign === -this.upSign &&
      Math.abs(mag - G) < this.config.gravityTol &&
      Math.abs(g.z) > 0.9 * mag &&
      this.isStill(this.config.stillWindowMs);

    if (!flat) {
      this.faceDownSince = null;
      return;
    }
    if (this.faceDownSince === null) this.faceDownSince = t;
    if (t - this.faceDownSince >= this.config.faceDownMs) {
      this.gRef = { ...g };
      this.latched = null;
      this.ambiguousSince = null;
      this.faceDownSince = null;
      this.setState("FACE_DOWN");
    }
  }

  /**
   * FACE_DOWN → LIFTING: al primo superamento della soglia di tilt la direzione
   * viene latchata e non viene MAI più ricalcolata (regola d'oro). La zona
   * morta diagonale può attendere ambiguousGraceMs che il gesto si definisca;
   * se resta ambiguo si latcha `null` → out di default. Mai un errore in scena.
   */
  private checkLift(t: number) {
    const tilt = angleBetween(this.g!, this.gRef!);
    if (tilt <= toRad(this.config.latchDeg)) {
      this.ambiguousSince = null;
      return;
    }

    const { dx, dy } = this.planarDeviation();
    const ambiguous = isAmbiguous(dx, dy, this.config.ambiguousRatio);

    if (ambiguous && this.config.ambiguousStrategy === "wait") {
      if (this.ambiguousSince === null) {
        this.ambiguousSince = t;
        return;
      }
      if (t - this.ambiguousSince < this.config.ambiguousGraceMs) return;
    }

    this.latched = {
      direction: ambiguous ? null : latchDirection(dx, dy),
      touch: this.touchActive,
    };
    this.ambiguousSince = null;
    this.setState("LIFTING");
  }

  /**
   * LIFTING → DONE quando lo schermo torna verso l'alto, stabile per faceUpMs.
   * LIFTING → FACE_DOWN (ri-armo pulito) se il mago ci ripensa e riposa il
   * telefono: il latch si azzera e gRef si ricalibra al prossimo posarsi.
   */
  private checkFaceUp(t: number) {
    const d = dot(norm(this.g!), norm(this.gRef!));

    // Ripensamento: di nuovo faccia in giù e fermo → si ri-arma da capo.
    if (d > this.config.faceDownDot) {
      const g = this.g!;
      if (
        Math.abs(magnitude(g) - G) < this.config.gravityTol &&
        this.isStill(this.config.stillWindowMs)
      ) {
        if (this.faceDownSince === null) this.faceDownSince = t;
        if (t - this.faceDownSince >= this.config.faceDownMs) {
          this.gRef = { ...g };
          this.latched = null;
          this.faceDownSince = null;
          this.setState("FACE_DOWN");
        }
        return;
      }
    }
    this.faceDownSince = null;

    if (d < this.config.faceUpDot) {
      if (this.faceUpSince === null) this.faceUpSince = t;
      if (
        t - this.faceUpSince >= this.config.faceUpMs &&
        this.isStill(this.config.faceUpMs)
      ) {
        this.setState("DONE");
        this.cb.onReveal(this.latched ?? { direction: null, touch: false });
      }
    } else {
      this.faceUpSince = null;
    }
  }

  // --- Supporto ----------------------------------------------------------------

  /**
   * Deviazione planare della gravità rispetto al riferimento, proiettata sugli
   * assi X/Y del dispositivo, con l'eventuale rimappatura di piattaforma.
   */
  private planarDeviation(): { dx: number; dy: number } {
    const g = norm(this.g!);
    const r = norm(this.gRef!);
    return {
      dx: (g.x - r.x) * (this.config.invertX ? -1 : 1),
      dy: (g.y - r.y) * (this.config.invertY ? -1 : 1),
    };
  }

  private pushWindow(s: MotionSample) {
    this.window.push(s);
    const cutoff = s.t - Math.max(this.config.stillWindowMs, 1000);
    while (this.window.length > 0 && this.window[0].t < cutoff) {
      this.window.shift();
    }
  }

  /** Fermo = escursione per componente sotto soglia negli ultimi `ms`. */
  private isStill(ms: number): boolean {
    if (this.window.length < 2) return false;
    const t = this.window[this.window.length - 1].t;
    const recent = this.window.filter((s) => s.t >= t - ms);
    // La finestra deve coprire quasi tutto l'intervallo richiesto.
    if (recent.length < 2 || t - recent[0].t < ms * 0.6) return false;
    for (const axis of ["x", "y", "z"] as const) {
      let min = Infinity;
      let max = -Infinity;
      for (const s of recent) {
        if (s[axis] < min) min = s[axis];
        if (s[axis] > max) max = s[axis];
      }
      if (max - min > this.config.stillTol) return false;
    }
    return true;
  }

  private setState(next: EngineState) {
    if (this.state === next) return;
    this.state = next;
    this.cb.onStateChange?.(next);
  }
}
