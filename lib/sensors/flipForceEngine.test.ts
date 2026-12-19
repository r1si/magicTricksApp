import { describe, expect, it } from "vitest";
import {
  FlipForceEngine,
  isAmbiguous,
  latchDirection,
  type EngineState,
  type FlipResult,
} from "./flipForceEngine";
import { angleBetween, norm, toDeg, vec3 } from "./vec";

// --- Aritmetica ------------------------------------------------------------

describe("vec", () => {
  it("angleBetween è robusto e in radianti", () => {
    expect(toDeg(angleBetween(vec3(0, 0, 1), vec3(0, 0, 1)))).toBeCloseTo(0);
    expect(toDeg(angleBetween(vec3(0, 0, 1), vec3(0, 0, -1)))).toBeCloseTo(180);
    expect(toDeg(angleBetween(vec3(1, 0, 0), vec3(0, 0, 1)))).toBeCloseTo(90);
  });

  it("norm del vettore nullo non produce NaN", () => {
    expect(norm(vec3())).toEqual(vec3());
  });
});

describe("latchDirection", () => {
  it("sceglie il quadrante dominante", () => {
    expect(latchDirection(1, 0.2)).toBe("RIGHT");
    expect(latchDirection(-1, 0.2)).toBe("LEFT");
    expect(latchDirection(0.2, 1)).toBe("TOP");
    expect(latchDirection(0.2, -1)).toBe("BOTTOM");
  });
});

describe("isAmbiguous", () => {
  it("diagonale a 45° = ambiguo, dominanza netta = no", () => {
    expect(isAmbiguous(1, 1, 0.25)).toBe(true);
    expect(isAmbiguous(1, 0.8, 0.25)).toBe(true); // entro il 25%
    expect(isAmbiguous(1, 0.5, 0.25)).toBe(false);
    expect(isAmbiguous(0, 0, 0.25)).toBe(true); // sollevato in verticale
  });
});

// --- Motore ------------------------------------------------------------------

const G = 9.81;
const DT = 16; // ~60 Hz

type Harness = {
  engine: FlipForceEngine;
  reveals: FlipResult[];
  states: EngineState[];
  /** Alimenta g costante per `ms`, avanzando il clock sintetico. */
  hold: (g: { x: number; y: number; z: number }, ms: number) => void;
  /** Interpola linearmente da g0 a g1 in `ms` (gesto di flip). */
  ramp: (
    g0: { x: number; y: number; z: number },
    g1: { x: number; y: number; z: number },
    ms: number,
  ) => void;
};

function makeHarness(
  config?: ConstructorParameters<typeof FlipForceEngine>[1],
) {
  const reveals: FlipResult[] = [];
  const states: EngineState[] = [];
  const engine = new FlipForceEngine(
    {
      onReveal: (r) => reveals.push(r),
      onStateChange: (s) => states.push(s),
    },
    config,
  );
  let t = 0;
  const h: Harness = {
    engine,
    reveals,
    states,
    hold(g, ms) {
      for (let end = t + ms; t < end; t += DT) {
        engine.feed({ ...g, t });
      }
    },
    ramp(g0, g1, ms) {
      const start = t;
      for (let end = t + ms; t < end; t += DT) {
        const k = (t - start) / ms;
        engine.feed({
          x: g0.x + (g1.x - g0.x) * k,
          y: g0.y + (g1.y - g0.y) * k,
          z: g0.z + (g1.z - g0.z) * k,
          t,
        });
      }
    },
  };
  return h;
}

const FACE_DOWN = { x: 0, y: 0, z: G };
const FACE_UP = { x: 0, y: 0, z: -G };

describe("FlipForceEngine", () => {
  it("girato e fermo ≥800ms → FACE_DOWN (calibrazione gRef)", () => {
    const h = makeHarness();
    h.hold(FACE_UP, 200);
    h.hold(FACE_DOWN, 2000);
    expect(h.engine.getState()).toBe("FACE_DOWN");
  });

  it("fermo a schermo in su NON calibra FACE_DOWN (niente reveal a faccia in giù)", () => {
    const h = makeHarness();
    h.hold(FACE_UP, 1500);
    expect(h.engine.getState()).toBe("ARMED");
    // Girarlo sul tavolo è la posa, non il sollevamento.
    h.ramp(FACE_UP, FACE_DOWN, 300);
    h.hold(FACE_DOWN, 2000);
    expect(h.engine.getState()).toBe("FACE_DOWN");
    expect(h.reveals).toEqual([]);
  });

  it("segno di piattaforma opposto: stessa logica con z invertito", () => {
    const h = makeHarness();
    const up = { x: 0, y: 0, z: G };
    const down = { x: 0, y: 0, z: -G };
    h.hold(up, 1500);
    expect(h.engine.getState()).toBe("ARMED");
    h.ramp(up, down, 300);
    h.hold(down, 2000);
    expect(h.engine.getState()).toBe("FACE_DOWN");
  });

  it("in mano (segnale mosso) NON entra in FACE_DOWN", () => {
    const h = makeHarness();
    // Oscillazione ampia: mai fermo abbastanza a lungo.
    for (let i = 0; i < 120; i++) {
      h.hold({ x: Math.sin(i) * 3, y: 0, z: G }, DT);
    }
    expect(h.engine.getState()).toBe("ARMED");
  });

  it("flip verso destra → latch RIGHT e reveal a faccia in su", () => {
    const h = makeHarness();
    h.hold(FACE_UP, 200);
    h.hold(FACE_DOWN, 2000);
    // Si stacca il bordo: la gravità scivola verso +X oltre la soglia di 15°.
    h.ramp(FACE_DOWN, { x: 5, y: 0.3, z: 8.4 }, 250);
    expect(h.engine.getState()).toBe("LIFTING");
    // Il resto del gesto è caotico ma la direzione è già latchata.
    h.ramp({ x: 5, y: 0.3, z: 8.4 }, FACE_UP, 300);
    h.hold(FACE_UP, 800);
    expect(h.reveals).toEqual([{ direction: "RIGHT", touch: false }]);
    expect(h.engine.getState()).toBe("DONE");
  });

  it("assi invertiti: lo stesso gesto latcha LEFT", () => {
    const h = makeHarness({ invertX: true });
    h.hold(FACE_UP, 200);
    h.hold(FACE_DOWN, 2000);
    h.ramp(FACE_DOWN, { x: 5, y: 0.3, z: 8.4 }, 250);
    h.ramp({ x: 5, y: 0.3, z: 8.4 }, FACE_UP, 300);
    h.hold(FACE_UP, 800);
    expect(h.reveals).toEqual([{ direction: "LEFT", touch: false }]);
  });

  it("sollevamento diagonale persistente → direzione null (out di default)", () => {
    const h = makeHarness();
    h.hold(FACE_UP, 200);
    h.hold(FACE_DOWN, 2000);
    h.ramp(FACE_DOWN, { x: 4, y: 4, z: 8 }, 250);
    h.ramp({ x: 4, y: 4, z: 8 }, FACE_UP, 300);
    h.hold(FACE_UP, 800);
    expect(h.reveals).toEqual([{ direction: null, touch: false }]);
  });

  it("tocco attivo al latch → touch:true (set B)", () => {
    const h = makeHarness();
    h.hold(FACE_UP, 200);
    h.hold(FACE_DOWN, 2000);
    h.engine.setTouchActive(true);
    h.ramp(FACE_DOWN, { x: 0.3, y: -5, z: 8.4 }, 250);
    h.engine.setTouchActive(false); // dopo il latch: non cambia nulla
    h.ramp({ x: 0.3, y: -5, z: 8.4 }, FACE_UP, 300);
    h.hold(FACE_UP, 800);
    expect(h.reveals).toEqual([{ direction: "BOTTOM", touch: true }]);
  });

  it("ripensamento (posa–solleva–riposa): si ri-arma pulito e rilatcha", () => {
    const h = makeHarness();
    h.hold(FACE_UP, 200);
    h.hold(FACE_DOWN, 2000);
    // Primo accenno di sollevamento a destra...
    h.ramp(FACE_DOWN, { x: 5, y: 0.3, z: 8.4 }, 250);
    expect(h.engine.getState()).toBe("LIFTING");
    // ...ma il mago riappoggia il telefono.
    h.ramp({ x: 5, y: 0.3, z: 8.4 }, FACE_DOWN, 250);
    h.hold(FACE_DOWN, 1500);
    expect(h.engine.getState()).toBe("FACE_DOWN");
    // Nuovo gesto, direzione diversa: vince l'ultimo latch.
    h.ramp(FACE_DOWN, { x: 0.3, y: 5, z: 8.4 }, 250);
    h.ramp({ x: 0.3, y: 5, z: 8.4 }, FACE_UP, 300);
    h.hold(FACE_UP, 800);
    expect(h.reveals).toEqual([{ direction: "TOP", touch: false }]);
  });

  it("reset() riporta in ARMED e azzera il latch", () => {
    const h = makeHarness();
    h.hold(FACE_UP, 200);
    h.hold(FACE_DOWN, 2000);
    h.ramp(FACE_DOWN, { x: 5, y: 0.3, z: 8.4 }, 250);
    h.engine.reset();
    expect(h.engine.getState()).toBe("ARMED");
    expect(h.engine.snapshot().latched).toBeNull();
  });
});
