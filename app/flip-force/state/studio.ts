import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FlipEngineConfig } from "@/lib/sensors/flipForceEngine";
import { newId, type OutDrawing } from "../logic/strokes";
import type { OutMapping, TriggerKey } from "../logic/resolveOut";

// Lo "studio" del mago: predizioni registrate, routine (mappature
// direzione→out) e calibrazione dei sensori. Si configura tutto nel dossier
// (/segreti/la-predizione) e il gioco lo legge. Persiste in localStorage.

export type Routine = {
  id: string;
  name: string;
  mapping: OutMapping;
};

/** Sottoinsieme della config del motore esposto alla calibrazione (§6). */
export type SensorTuning = Pick<
  FlipEngineConfig,
  "latchDeg" | "faceDownMs" | "invertX" | "invertY" | "ambiguousStrategy"
>;

export const DEFAULT_TUNING: SensorTuning = {
  latchDeg: 15,
  faceDownMs: 800,
  invertX: false,
  invertY: false,
  ambiguousStrategy: "wait",
};

const firstRoutine = (): Routine => ({
  id: "routine-1",
  name: "Routine principale",
  mapping: {},
});

type FlipForceStudioState = {
  outs: OutDrawing[];
  routines: Routine[];
  activeRoutineId: string;
  tuning: SensorTuning;
  /** Il tocco durante il flip seleziona il set B di out (§3.6). */
  touchSetB: boolean;
  /**
   * Alla rivelazione il disegno si ri-compone tratto per tratto (replay). Se
   * disattivato (default) l'out appare già completo, senza animazione.
   */
  animateReveal: boolean;

  saveOut: (out: OutDrawing) => void;
  deleteOut: (id: string) => void;
  renameOut: (id: string, label: string) => void;

  addRoutine: (name: string) => string;
  renameRoutine: (id: string, name: string) => void;
  deleteRoutine: (id: string) => void;
  setActiveRoutine: (id: string) => void;
  setMapping: (key: TriggerKey, outId: string | null) => void;

  setTuning: (patch: Partial<SensorTuning>) => void;
  setTouchSetB: (v: boolean) => void;
  setAnimateReveal: (v: boolean) => void;
};

export const useFlipForceStudio = create<FlipForceStudioState>()(
  persist(
    (set) => ({
      outs: [],
      routines: [firstRoutine()],
      activeRoutineId: "routine-1",
      tuning: DEFAULT_TUNING,
      touchSetB: false,
      animateReveal: false,

      saveOut: (out) => set((s) => ({ outs: [...s.outs, out] })),
      deleteOut: (id) =>
        set((s) => ({
          outs: s.outs.filter((o) => o.id !== id),
          // L'out sparisce anche da ogni mappatura che lo usava.
          routines: s.routines.map((r) => ({
            ...r,
            mapping: Object.fromEntries(
              Object.entries(r.mapping).filter(([, v]) => v !== id),
            ) as OutMapping,
          })),
        })),
      renameOut: (id, label) =>
        set((s) => ({
          outs: s.outs.map((o) => (o.id === id ? { ...o, label } : o)),
        })),

      addRoutine: (name) => {
        const id = newId();
        set((s) => ({
          routines: [...s.routines, { id, name, mapping: {} }],
          activeRoutineId: id,
        }));
        return id;
      },
      renameRoutine: (id, name) =>
        set((s) => ({
          routines: s.routines.map((r) => (r.id === id ? { ...r, name } : r)),
        })),
      deleteRoutine: (id) =>
        set((s) => {
          const routines = s.routines.filter((r) => r.id !== id);
          // Mai senza routine: ne resta sempre almeno una.
          if (routines.length === 0) routines.push(firstRoutine());
          return {
            routines,
            activeRoutineId:
              s.activeRoutineId === id ? routines[0].id : s.activeRoutineId,
          };
        }),
      setActiveRoutine: (activeRoutineId) => set({ activeRoutineId }),
      setMapping: (key, outId) =>
        set((s) => ({
          routines: s.routines.map((r) => {
            if (r.id !== s.activeRoutineId) return r;
            const mapping = { ...r.mapping };
            if (outId) mapping[key] = outId;
            else delete mapping[key];
            return { ...r, mapping };
          }),
        })),

      setTuning: (patch) => set((s) => ({ tuning: { ...s.tuning, ...patch } })),
      setTouchSetB: (touchSetB) => set({ touchSetB }),
      setAnimateReveal: (animateReveal) => set({ animateReveal }),
    }),
    {
      name: "flipforce:studio",
      version: 1,
    },
  ),
);

/** Routine attiva (sempre presente per costruzione). */
export function activeRoutine(s: {
  routines: Routine[];
  activeRoutineId: string;
}): Routine {
  return s.routines.find((r) => r.id === s.activeRoutineId) ?? s.routines[0];
}

export function outById(
  outs: OutDrawing[],
  id: string | null,
): OutDrawing | null {
  if (!id) return null;
  return outs.find((o) => o.id === id) ?? null;
}
