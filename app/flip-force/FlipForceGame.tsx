"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { CloseIcon } from "@/components/icons/CloseIcon";
import { useGameChrome } from "@/lib/gameChrome";
import { useDict } from "@/lib/i18n";
import {
  FlipForceEngine,
  type FlipResult,
} from "@/lib/sensors/flipForceEngine";
import { requestMotionPermission } from "@/lib/sensors/motionPermission";
import { WakeLockHolder } from "@/lib/wakeLock";
import { PaperSheet } from "./components/PaperSheet";
import {
  SketchCanvas,
  type SketchCanvasHandle,
} from "./components/SketchCanvas";
import { OutCanvas } from "./components/OutCanvas";
import { resolveOutId } from "./logic/resolveOut";
import type { OutDrawing, ScribbleMeta } from "./logic/strokes";
import { activeRoutine, outById, useFlipForceStudio } from "./state/studio";

// Gioco "La Predizione" (modulo Flip Force). Caricato on-demand (ssr:false).
//
// Fasi di scena:
//   intro   — sipario: titolo e "Inizia" (il tap sblocca sensori/fullscreen)
//   drawing — finto scarabocchio sul block-notes (l'input si butta: teatro)
//   frozen  — il disegno resta congelato ~1s, poi fade a nero
//   armed   — schermo nero pieno; il Sensor Engine ascolta il tavolo
//   reveal  — il foglio con l'out scelto dalla direzione del sollevamento;
//             nessun elemento UI: lo schermo è esaminabile dal pubblico.
//
// Gesti nascosti: doppio tap a due dita chiude lo scarabocchio (e, in armed,
// forza l'out di DEFAULT se i sensori tacciono); long-press 3s in un angolo
// resetta dopo la rivelazione; shake nei primi 2s del reveal → abort a nero.

type Phase = "intro" | "drawing" | "frozen" | "armed" | "reveal";

const FREEZE_MS = 1000;
const TWO_FINGER_DOUBLE_TAP_MS = 500;
const RESET_HOLD_MS = 3000;
const SHAKE_WINDOW_MS = 2000;
const SHAKE_SPIKE = 8; // m/s² oltre la gravità
const G = 9.81;

const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

type LockableOrientation = ScreenOrientation & {
  lock?: (orientation: string) => Promise<void>;
};

/** Zona invisibile che scatta dopo un long-press di 3 secondi. */
function CornerHold({
  onHold,
  className,
}: {
  onHold: () => void;
  className: string;
}) {
  const timer = useRef<number | null>(null);
  const clear = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);
  useEffect(() => clear, [clear]);
  return (
    <span
      className={`absolute z-10 h-24 w-24 ${className}`}
      onPointerDown={() => {
        clear();
        timer.current = window.setTimeout(onHold, RESET_HOLD_MS);
      }}
      onPointerUp={clear}
      onPointerLeave={clear}
      onPointerCancel={clear}
    />
  );
}

export default function FlipForceGame() {
  const dict = useDict();
  const [phase, setPhase] = useState<Phase>("intro");
  const [revealed, setRevealed] = useState<OutDrawing | null>(null);
  // Animazione di ricomposizione del disegno: opzione dello studio, di default
  // spenta (l'out appare già completo). Attivandola torna il replay tratto per
  // tratto.
  const animateReveal = useFlipForceStudio((s) => s.animateReveal);

  const containerRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<SketchCanvasHandle>(null);
  const engineRef = useRef<FlipForceEngine | null>(null);
  const wakeLock = useRef<WakeLockHolder | null>(null);
  // Metadati del finto scarabocchio: calibrano la velocità del replay (§4).
  const [scribble, setScribble] = useState<ScribbleMeta>({
    durationMs: 0,
    strokeCount: 0,
  });
  const lastTwoFingerTap = useRef(0);

  const setChromeHidden = useGameChrome((s) => s.setHidden);

  if (wakeLock.current == null) wakeLock.current = new WakeLockHolder();

  // --- Risoluzione dell'out -------------------------------------------------

  const showResult = useCallback((result: FlipResult) => {
    const s = useFlipForceStudio.getState();
    // Set B disattivato → il tocco durante il flip è innocuo.
    const effective: FlipResult = {
      direction: result.direction,
      touch: s.touchSetB && result.touch,
    };
    const outId = resolveOutId(activeRoutine(s).mapping, effective);
    setRevealed(outById(s.outs, outId));
    setPhase("reveal");
  }, []);

  // --- Sensor Engine: vive solo in ARMED ------------------------------------

  useEffect(() => {
    if (phase !== "armed") return;
    const tuning = useFlipForceStudio.getState().tuning;
    const engine = new FlipForceEngine({ onReveal: showResult }, tuning);
    engine.start();
    engineRef.current = engine;
    return () => {
      engine.stop();
      engineRef.current = null;
    };
  }, [phase, showResult]);

  // Wake lock: dal momento in cui il telefono va a faccia in giù fino al
  // reset. Uno schermo che si blocca in scena è un disastro (§2).
  useEffect(() => {
    const lock = wakeLock.current!;
    if (phase === "armed" || phase === "reveal") void lock.acquire();
    if (phase === "intro") lock.release();
  }, [phase]);
  useEffect(() => () => wakeLock.current?.release(), []);

  // La X di uscita sparisce dallo scarabocchio in poi: da lì lo schermo è
  // "in scena" e non deve mostrare alcun elemento UI.
  useEffect(() => {
    setChromeHidden(phase !== "intro");
  }, [phase, setChromeHidden]);
  useEffect(() => () => setChromeHidden(false), [setChromeHidden]);

  // Congelamento del finto disegno, poi il fade a nero (coperto dal gesto di
  // girare il telefono verso il tavolo).
  useEffect(() => {
    if (phase !== "frozen") return;
    const id = window.setTimeout(() => setPhase("armed"), FREEZE_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  // Abort d'emergenza: shake nei primi 2s del reveal → si torna a nero e si
  // può ri-eseguire il flip ("aspetta, non ancora...").
  useEffect(() => {
    if (phase !== "reveal") return;
    let spikes = 0;
    let lastSpike = 0;
    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity;
      if (!a || a.x === null || a.y === null || a.z === null) return;
      const excess = Math.hypot(a.x, a.y, a.z) - G;
      const t = performance.now();
      if (excess > SHAKE_SPIKE && t - lastSpike > 120) {
        lastSpike = t;
        spikes += 1;
        if (spikes >= 2) {
          setRevealed(null);
          setPhase("armed");
        }
      }
    };
    window.addEventListener("devicemotion", onMotion);
    const id = window.setTimeout(
      () => window.removeEventListener("devicemotion", onMotion),
      SHAKE_WINDOW_MS,
    );
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("devicemotion", onMotion);
    };
  }, [phase]);

  // --- Gesti ------------------------------------------------------------------

  /** Doppio tap a due dita: il gesto mascherato che manda avanti la scena. */
  const twoFingerTap = useCallback(
    (e: React.TouchEvent, onDouble: () => void) => {
      if (e.touches.length < 2) return;
      const t = performance.now();
      if (t - lastTwoFingerTap.current < TWO_FINGER_DOUBLE_TAP_MS) {
        lastTwoFingerTap.current = 0;
        onDouble();
      } else {
        lastTwoFingerTap.current = t;
      }
    },
    [],
  );

  const handleStart = async () => {
    // Il permesso iOS va chiesto dentro il gesto; l'esito resta consultabile
    // dal pannello segreto, mai mostrato in scena.
    await requestMotionPermission();
    try {
      await containerRef.current?.requestFullscreen?.({
        navigationUI: "hide",
      });
    } catch {
      // Fullscreen non disponibile (iOS Safari): si gioca comunque.
    }
    try {
      await (screen.orientation as LockableOrientation).lock?.("portrait");
    } catch {
      // Lock non supportato: il layout resta comunque portrait-first.
    }
    setPhase("drawing");
  };

  const finishDrawing = useCallback(() => {
    const sketch = sketchRef.current;
    setScribble({
      durationMs: sketch?.getDurationMs() ?? 0,
      strokeCount: sketch?.getStrokes().length ?? 0,
    });
    setPhase("frozen");
  }, []);

  // Fallback del gesto d'uscita: doppio tap nell'angolo in basso a destra.
  // Basato su pointerdown (dblclick su mobile è inaffidabile).
  const lastCornerTap = useRef(0);
  const cornerDoubleTap = useCallback(() => {
    const t = performance.now();
    if (t - lastCornerTap.current < 400) {
      lastCornerTap.current = 0;
      finishDrawing();
    } else {
      lastCornerTap.current = t;
    }
  }, [finishDrawing]);

  const forceDefaultReveal = useCallback(() => {
    // Sensori silenti (permesso negato, hardware assente): l'out di DEFAULT
    // in scena vale più di qualunque messaggio d'errore (§5.4).
    showResult({ direction: null, touch: false });
  }, [showResult]);

  const reset = useCallback(() => {
    setRevealed(null);
    setPhase("intro");
    void document.exitFullscreen?.().catch(() => {});
  }, []);

  // Il replay della rivelazione è plausibile se resta in scala con il tempo
  // passato a scarabocchiare (mai un capolavoro istantaneo).
  const replayMs = clamp(scribble.durationMs * 0.25, 350, 900);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-1 touch-none flex-col select-none"
    >
      {phase === "intro" && (
        <div className="flex flex-1 items-center justify-center p-4">
          <section className="keyline animate-card-in flex w-full max-w-sm flex-col items-center gap-4 p-8 text-center">
            <p className="text-gold-500/90 font-mono text-xs tracking-[0.18em] uppercase">
              {dict.flipForceGame.introEyebrow}
            </p>
            <h1 className="text-display text-display-xl">
              {dict.games["la-predizione"].title}
            </h1>
            <p className="text-ivory-50/70 text-sm">
              {dict.flipForceGame.introBody}
            </p>
            <Button onClick={handleStart} className="mt-2 w-full">
              {dict.flipForceGame.start}
            </Button>
          </section>
        </div>
      )}

      {(phase === "drawing" || phase === "frozen") && (
        <PaperSheet className="absolute inset-0">
          <div
            className={`absolute inset-0 ${
              phase === "frozen" ? "pointer-events-none" : ""
            }`}
            onTouchStart={(e) => twoFingerTap(e, finishDrawing)}
          >
            <SketchCanvas ref={sketchRef} />
            {/* Ritorno all'inizio: X discreta (bianco su avorio, quasi
                filigrana) in alto a destra del block-notes. */}
            {phase === "drawing" && (
              <button
                type="button"
                aria-label={dict.common.back}
                onClick={reset}
                className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-20 inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/40"
              >
                <CloseIcon size={18} />
              </button>
            )}
            {/* Uscita alternativa, mascherata da "salvataggio": doppio tap
                nell'angolo in basso a destra. */}
            <span
              aria-hidden
              className="absolute right-0 bottom-0 z-10 h-16 w-16"
              onPointerDown={cornerDoubleTap}
            />
          </div>
        </PaperSheet>
      )}

      {phase === "reveal" && (
        <PaperSheet className="absolute inset-0">
          {revealed && (
            <OutCanvas
              out={revealed}
              mode={animateReveal ? "replay" : "static"}
              replayMs={replayMs}
              className="absolute inset-0"
            />
          )}
          {/* Reset nascosto: long-press 3s in un angolo qualsiasi. */}
          <CornerHold onHold={reset} className="top-0 left-0" />
          <CornerHold onHold={reset} className="top-0 right-0" />
          <CornerHold onHold={reset} className="bottom-0 left-0" />
          <CornerHold onHold={reset} className="right-0 bottom-0" />
          {/* Chiusura esplicita: la X in alto a destra è sempre disponibile
              nella rivelazione (oltre al reset mascherato). */}
          <button
            type="button"
            aria-label={dict.common.close}
            onClick={reset}
            className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-20 inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/40"
          >
            <CloseIcon size={18} />
          </button>
        </PaperSheet>
      )}

      {/* Sipario nero (§2): mentre il telefono è sul tavolo lo schermo deve
          essere NERO PIENO — non un tema scuro: nessuna luce dai bordi. Il
          fade è coperto dal movimento con cui si gira il telefono. */}
      <div
        aria-hidden={phase !== "armed"}
        onTouchStart={
          phase === "armed"
            ? (e) => twoFingerTap(e, forceDefaultReveal)
            : undefined
        }
        className={`absolute inset-0 z-50 bg-black transition-opacity duration-500 ${
          phase === "armed" ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </div>
  );
}
