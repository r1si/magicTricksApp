"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/Button";
import { Rich, fmt, useDict, type Dictionary } from "@/lib/i18n";
import {
  FlipForceEngine,
  type EngineSnapshot,
  type FlipDirection,
  type FlipResult,
} from "@/lib/sensors/flipForceEngine";
import {
  getMotionPermissionOutcome,
  requestMotionPermission,
  type MotionPermission,
} from "@/lib/sensors/motionPermission";
import { OutCanvas } from "@/app/flip-force/components/OutCanvas";
import { PaperSheet } from "@/app/flip-force/components/PaperSheet";
import {
  SketchCanvas,
  type SketchCanvasHandle,
} from "@/app/flip-force/components/SketchCanvas";
import {
  DIRECTIONS,
  resolveOutId,
  type TriggerKey,
} from "@/app/flip-force/logic/resolveOut";
import { makeOut } from "@/app/flip-force/logic/strokes";
import {
  activeRoutine,
  outById,
  useFlipForceStudio,
  DEFAULT_TUNING,
} from "@/app/flip-force/state/studio";

// Lo "studio" del mago per La Predizione: registra gli out, mappa le
// direzioni, calibra i sensori e prova il flip con il debug overlay.
// Tutto persiste in localStorage e il gioco lo legge (state/studio.ts).

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gold-500/90 font-mono text-xs tracking-[0.18em] uppercase">
      {children}
    </p>
  );
}

// True solo dopo l'idratazione: il primo render client combacia col server.
function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

// Etichette dei trigger, localizzate: si costruiscono dal dizionario corrente.
function triggerLabel(
  t: Dictionary["flipForceStudio"],
  key: TriggerKey,
): string {
  if (key === "DEFAULT") return t.defaultTrigger;
  if (key.endsWith("_TOUCH")) {
    return `${t.dirs[key.replace("_TOUCH", "") as FlipDirection]} ${t.plusTouch}`;
  }
  return t.dirs[key as FlipDirection];
}

const selectClass =
  "keyline min-h-11 w-full appearance-none rounded-md border-ivory-50/25 " +
  "bg-surface px-3 text-sm text-ivory-50";

// --- 1 · Editor degli out ------------------------------------------------------

function OutEditor() {
  const hydrated = useHydrated();
  const t = useDict().flipForceStudio.outs;
  const store = useFlipForceStudio();
  const outs = hydrated ? store.outs : [];
  const sketchRef = useRef<SketchCanvasHandle>(null);
  const [label, setLabel] = useState("");
  const [hasStrokes, setHasStrokes] = useState(false);
  // Id dell'out in replay nell'anteprima (rimontato a ogni richiesta).
  const [replaying, setReplaying] = useState<{
    id: string;
    key: number;
  } | null>(null);

  const save = () => {
    const sketch = sketchRef.current;
    if (!sketch) return;
    const strokes = sketch.getStrokes();
    if (strokes.length === 0 || !label.trim()) return;
    store.saveOut(makeOut(label.trim(), strokes, sketch.getAspect()));
    sketch.clear();
    setLabel("");
    setHasStrokes(false);
  };

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h3 className="text-display text-title">{t.title}</h3>
      </div>
      <p className="text-ivory-50/70">{t.intro}</p>

      {/* Registrazione */}
      <div className="keyline flex flex-col gap-3 p-4">
        <PaperSheet className="aspect-[3/4] w-full overflow-hidden rounded-md">
          <SketchCanvas
            ref={sketchRef}
            onStrokesChange={(s) => setHasStrokes(s.length > 0)}
          />
        </PaperSheet>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder={t.namePlaceholder}
            aria-label={t.nameLabel}
            className="keyline bg-surface text-ivory-50 placeholder:text-ivory-50/40 min-h-11 flex-1 rounded-md px-3 text-sm"
          />
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                sketchRef.current?.clear();
                setHasStrokes(false);
              }}
            >
              {t.clear}
            </Button>
            <Button onClick={save} disabled={!hasStrokes || !label.trim()}>
              {t.save}
            </Button>
          </div>
        </div>
      </div>

      {/* Archivio */}
      {outs.length === 0 ? (
        <p className="text-ivory-50/55 text-sm">{t.empty}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {outs.map((out) => (
            <li key={out.id} className="keyline flex flex-col gap-2 p-2">
              <PaperSheet className="relative w-full overflow-hidden rounded-sm">
                <div style={{ aspectRatio: "3 / 4" }}>
                  <OutCanvas
                    key={
                      replaying?.id === out.id ? `r-${replaying.key}` : "static"
                    }
                    out={out}
                    mode={replaying?.id === out.id ? "replay" : "static"}
                    replayMs={Math.min(1500, Math.max(500, out.durationMs))}
                  />
                </div>
              </PaperSheet>
              <span className="text-display truncate text-center text-xs">
                {out.label}
              </span>
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setReplaying({ id: out.id, key: Date.now() })}
                  className="text-gold-300 hover:text-gold-500 text-xs underline-offset-2 hover:underline"
                >
                  {t.replay}
                </button>
                <button
                  type="button"
                  onClick={() => store.deleteOut(out.id)}
                  className="text-wine-500 text-xs underline-offset-2 hover:underline"
                >
                  {t.delete}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// --- 2 · Routine e mappatura ---------------------------------------------------

function MappingPanel() {
  const hydrated = useHydrated();
  const dict = useDict();
  const ts = dict.flipForceStudio;
  const t = ts.mapping;
  const store = useFlipForceStudio();
  const routines = hydrated ? store.routines : [];
  const outs = hydrated ? store.outs : [];
  const touchSetB = hydrated ? store.touchSetB : false;
  const animateReveal = hydrated ? store.animateReveal : false;
  const routine = hydrated ? activeRoutine(store) : null;

  const keys: TriggerKey[] = [
    ...DIRECTIONS,
    ...(touchSetB ? DIRECTIONS.map((d) => `${d}_TOUCH` as TriggerKey) : []),
    "DEFAULT",
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h3 className="text-display text-title">{t.title}</h3>
      </div>
      <p className="text-ivory-50/70">
        <Rich text={t.intro} />
      </p>

      {/* Selettore routine */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          aria-label={t.routineSelectLabel}
          value={routine?.id ?? ""}
          onChange={(e) => store.setActiveRoutine(e.target.value)}
          className={selectClass + " flex-1"}
        >
          {routines.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() =>
              store.addRoutine(
                fmt(t.routineDefaultName, { n: routines.length + 1 }),
              )
            }
          >
            {t.newRoutine}
          </Button>
          <Button
            variant="secondary"
            disabled={routines.length <= 1}
            onClick={() => routine && store.deleteRoutine(routine.id)}
          >
            {t.deleteRoutine}
          </Button>
        </div>
      </div>
      {routine && (
        <input
          type="text"
          value={routine.name}
          onChange={(e) => store.renameRoutine(routine.id, e.target.value)}
          aria-label={t.routineNameLabel}
          className="keyline bg-surface text-ivory-50 min-h-11 rounded-md px-3 text-sm"
        />
      )}

      {/* Tabella dei trigger */}
      <div className="keyline divide-ivory-50/8 flex flex-col divide-y p-2">
        {keys.map((key) => (
          <label
            key={key}
            className="flex items-center justify-between gap-3 p-2"
          >
            <span
              className={`text-sm ${
                key === "DEFAULT" ? "text-gold-300" : "text-ivory-50/80"
              }`}
            >
              {triggerLabel(ts, key)}
            </span>
            <select
              value={routine?.mapping[key] ?? ""}
              onChange={(e) => store.setMapping(key, e.target.value || null)}
              className={selectClass + " max-w-44"}
            >
              <option value="">—</option>
              {outs.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <label className="keyline flex items-center justify-between gap-3 p-4">
        <span className="flex flex-col">
          <span className="text-display text-sm">{t.setBTitle}</span>
          <span className="text-ivory-50/60 text-xs">{t.setBDesc}</span>
        </span>
        <input
          type="checkbox"
          checked={touchSetB}
          onChange={(e) => store.setTouchSetB(e.target.checked)}
          className="accent-gold-500 h-5 w-5"
        />
      </label>

      <label className="keyline flex items-center justify-between gap-3 p-4">
        <span className="flex flex-col">
          <span className="text-display text-sm">{t.animateTitle}</span>
          <span className="text-ivory-50/60 text-xs">{t.animateDesc}</span>
        </span>
        <input
          type="checkbox"
          checked={animateReveal}
          onChange={(e) => store.setAnimateReveal(e.target.checked)}
          className="accent-gold-500 h-5 w-5"
        />
      </label>
    </section>
  );
}

// --- 3 · Calibrazione ------------------------------------------------------------

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-baseline justify-between">
        <span className="text-ivory-50/80 text-sm">{label}</span>
        <span className="text-gold-300 font-mono text-sm">
          {value}
          {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="accent-gold-500"
      />
    </label>
  );
}

function CalibrationPanel() {
  const hydrated = useHydrated();
  const t = useDict().flipForceStudio.calibration;
  const store = useFlipForceStudio();
  const tuning = hydrated ? store.tuning : DEFAULT_TUNING;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h3 className="text-display text-title">{t.title}</h3>
      </div>
      <p className="text-ivory-50/70">{t.intro}</p>
      <div className="keyline flex flex-col gap-5 p-4">
        <Slider
          label={t.latch}
          value={tuning.latchDeg}
          min={10}
          max={25}
          step={1}
          unit="°"
          onChange={(latchDeg) => store.setTuning({ latchDeg })}
        />
        <Slider
          label={t.faceDownStability}
          value={tuning.faceDownMs}
          min={500}
          max={1500}
          step={100}
          unit=" ms"
          onChange={(faceDownMs) => store.setTuning({ faceDownMs })}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex items-center justify-between gap-3">
            <span className="text-ivory-50/80 text-sm">{t.invertX}</span>
            <input
              type="checkbox"
              checked={tuning.invertX}
              onChange={(e) => store.setTuning({ invertX: e.target.checked })}
              className="accent-gold-500 h-5 w-5"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-ivory-50/80 text-sm">{t.invertY}</span>
            <input
              type="checkbox"
              checked={tuning.invertY}
              onChange={(e) => store.setTuning({ invertY: e.target.checked })}
              className="accent-gold-500 h-5 w-5"
            />
          </label>
        </div>
        <label className="flex items-center justify-between gap-3">
          <span className="flex flex-col">
            <span className="text-ivory-50/80 text-sm">{t.ambiguousLabel}</span>
            <span className="text-ivory-50/55 text-xs">{t.ambiguousDesc}</span>
          </span>
          <select
            value={tuning.ambiguousStrategy}
            onChange={(e) =>
              store.setTuning({
                ambiguousStrategy: e.target.value as "wait" | "default",
              })
            }
            className={selectClass + " max-w-36"}
          >
            <option value="wait">{t.wait}</option>
            <option value="default">{t.defaultOption}</option>
          </select>
        </label>
      </div>
    </section>
  );
}

// --- 4 · Banco di prova -----------------------------------------------------------

type TestLogEntry = {
  id: number;
  result: FlipResult;
  outLabel: string;
};

function TestBench() {
  const dict = useDict();
  const ts = dict.flipForceStudio;
  const t = ts.bench;
  const [running, setRunning] = useState(false);
  const [permission, setPermission] = useState<MotionPermission | null>(null);
  const [snap, setSnap] = useState<EngineSnapshot | null>(null);
  const [log, setLog] = useState<TestLogEntry[]>([]);
  // Nessun campione entro qualche secondo dall'avvio: sensori muti (di solito
  // pagina non HTTPS — i sensori richiedono un contesto sicuro).
  const [silent, setSilent] = useState(false);
  const engineRef = useRef<FlipForceEngine | null>(null);
  // Avvio in corso (prompt permessi iOS aperto): blocca il secondo tap.
  const [starting, setStarting] = useState(false);
  const startingRef = useRef(false);
  const snapRef = useRef<EngineSnapshot | null>(null);
  const logId = useRef(0);
  const tuning = useFlipForceStudio((s) => s.tuning);

  // Le soglie si applicano a caldo mentre il banco è acceso.
  useEffect(() => {
    engineRef.current?.updateConfig(tuning);
  }, [tuning]);

  // Il render del debug è throttlato: la telemetria arriva a ~60 Hz.
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSnap(snapRef.current), 120);
    const silence = window.setTimeout(() => {
      if (snapRef.current === null) setSilent(true);
    }, 2500);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(silence);
    };
  }, [running]);

  const stop = () => {
    engineRef.current?.stop();
    engineRef.current = null;
    setRunning(false);
    setSnap(null);
  };
  useEffect(() => stop, []);

  const start = async () => {
    if (startingRef.current || engineRef.current) return;
    startingRef.current = true;
    setStarting(true);
    setSilent(false);
    snapRef.current = null;
    let perm: MotionPermission;
    try {
      perm = await requestMotionPermission();
    } finally {
      startingRef.current = false;
      setStarting(false);
    }
    setPermission(perm);
    if (perm === "denied" || perm === "unsupported") return;
    const engine = new FlipForceEngine(
      {
        onReveal: (result) => {
          const s = useFlipForceStudio.getState();
          const effective: FlipResult = {
            direction: result.direction,
            touch: s.touchSetB && result.touch,
          };
          const out = outById(
            s.outs,
            resolveOutId(activeRoutine(s).mapping, effective),
          );
          setLog((l) =>
            [
              {
                id: logId.current++,
                result: effective,
                outLabel: out?.label ?? t.noOutMapped,
              },
              ...l,
            ].slice(0, 12),
          );
          // Il banco si ri-arma da solo: 20 flip di fila senza toccare nulla.
          window.setTimeout(() => engineRef.current?.reset(), 1200);
        },
        onTelemetry: (s) => {
          snapRef.current = s;
        },
      },
      useFlipForceStudio.getState().tuning,
    );
    engine.start();
    engineRef.current = engine;
    setRunning(true);
  };

  const fmtNum = (n: number) => (n >= 0 ? " " : "") + n.toFixed(2);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h3 className="text-display text-title">{t.title}</h3>
      </div>
      <p className="text-ivory-50/70">{t.intro}</p>

      {!running ? (
        <Button
          onClick={start}
          disabled={starting}
          aria-busy={starting}
          className="self-start"
        >
          {t.start}
        </Button>
      ) : (
        <Button variant="secondary" onClick={stop} className="self-start">
          {t.stop}
        </Button>
      )}

      {(permission === "denied" || permission === "unsupported") && (
        <p className="border-wine-600/60 text-ivory-50/80 bg-wine-600/10 rounded-md border-l-2 px-3 py-2 text-sm">
          {permission === "denied" ? t.denied : t.unsupported}
        </p>
      )}

      {silent && running && (
        <p className="border-wine-600/60 text-ivory-50/80 bg-wine-600/10 rounded-md border-l-2 px-3 py-2 text-sm">
          {typeof window !== "undefined" && !window.isSecureContext ? (
            <Rich text={t.silentNoHttps} />
          ) : (
            t.silentNoSensors
          )}
        </p>
      )}

      {running && (
        <div className="keyline flex flex-col gap-3 p-4 font-mono text-sm">
          <span className="text-gold-500 flex items-center gap-2 text-xs tracking-wider uppercase">
            <span className="bg-gold-500 h-2 w-2 animate-pulse rounded-full" />
            {t.running}
          </span>
          <div className="text-ivory-50/80 grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-3">
            <span>
              {t.state}: {snap?.state ?? "—"}
            </span>
            <span>
              {t.tilt}: {(snap?.tiltDeg ?? 0).toFixed(1)}°
            </span>
            <span>
              {t.still}: {snap?.still ? t.yes : t.no}
            </span>
            <span>gx: {fmtNum(snap?.g.x ?? 0)}</span>
            <span>gy: {fmtNum(snap?.g.y ?? 0)}</span>
            <span>gz: {fmtNum(snap?.g.z ?? 0)}</span>
            <span>
              {t.touch}: {snap?.touch ? t.yes : t.no}
            </span>
            <span className="col-span-2">
              {t.latch}:{" "}
              {snap?.latched
                ? (snap.latched.direction ?? t.ambiguous) +
                  (snap.latched.touch ? ` ${ts.plusTouch}` : "")
                : "—"}
            </span>
          </div>
          <div className="border-ivory-50/10 border-t pt-2">
            <p className="text-ivory-50/55 pb-1 text-xs">
              {fmt(t.detections, { count: log.length })}
            </p>
            {log.length === 0 ? (
              <p className="text-ivory-50/40 text-xs">{t.noFlips}</p>
            ) : (
              <ol className="flex flex-col gap-0.5 text-xs">
                {log.map((e) => (
                  <li key={e.id} className="text-ivory-50/80">
                    <span className="text-gold-300">
                      {e.result.direction
                        ? triggerLabel(
                            ts,
                            e.result.touch
                              ? (`${e.result.direction}_TOUCH` as TriggerKey)
                              : e.result.direction,
                          )
                        : t.ambiguousToDefault}
                    </span>{" "}
                    → {e.outLabel}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}

      {!running && getMotionPermissionOutcome() === "denied" && (
        <p className="text-ivory-50/55 text-sm">{t.lastRunDeniedNote}</p>
      )}
    </section>
  );
}

export function FlipForceStudioPanel() {
  return (
    <div className="flex flex-col gap-10">
      <OutEditor />
      <MappingPanel />
      <CalibrationPanel />
      <TestBench />
    </div>
  );
}
