// Formato vettoriale dei disegni (specs Flip Force §5.1). Gli out sono
// registrati come tratti, non come bitmap: è ciò che permette il replay
// animato e conserva l'imperfezione autentica della mano del mago.

/** Punto normalizzato 0..1 rispetto al foglio (indipendente dallo schermo). */
export type StrokePoint = [x: number, y: number];

export type Stroke = {
  points: StrokePoint[];
  /** Timestamp di ogni punto, in ms dall'inizio del disegno. */
  t: number[];
  /** Spessore del tratto come frazione della larghezza del foglio. */
  width: number;
};

/** Una predizione pre-registrata (un "out"). */
export type OutDrawing = {
  id: string;
  label: string;
  strokes: Stroke[];
  durationMs: number;
  /** Proporzioni (w/h) del foglio su cui è stato registrato: il replay usa
   *  fit-contain, così il disegno non si stira su schermi diversi. */
  aspect: number;
};

/** Metadati del finto scarabocchio di scena: servono al replay plausibile. */
export type ScribbleMeta = {
  durationMs: number;
  strokeCount: number;
};

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function makeOut(
  label: string,
  strokes: Stroke[],
  aspect: number,
): OutDrawing {
  const durationMs = strokes.reduce(
    (max, s) => Math.max(max, s.t[s.t.length - 1] ?? 0),
    0,
  );
  return { id: newId(), label, strokes, durationMs, aspect };
}
