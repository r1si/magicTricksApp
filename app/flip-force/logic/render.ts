// Rendering 2D dei tratti su canvas (client-only). Condiviso tra il canvas di
// scena, l'editor degli out e il replay della rivelazione.

import type { Stroke } from "./strokes";

/** Colore dell'inchiostro dai token del design system (fallback = felt-900). */
export function inkColor(el: HTMLElement): string {
  const token = getComputedStyle(el)
    .getPropertyValue("--color-felt-900")
    .trim();
  return token || "#0e4d34";
}

function configureBrush(
  ctx: CanvasRenderingContext2D,
  ink: string,
  widthPx: number,
) {
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineWidth = widthPx;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

/** Area di disegno dentro il canvas (fit-contain per rispettare l'aspect). */
export type DrawRect = { x: number; y: number; w: number; h: number };

/**
 * Rettangolo centrato con proporzioni `aspect` (w/h) contenuto in w×h: un out
 * registrato su un foglio di proporzioni diverse non viene mai stirato.
 */
export function containRect(aspect: number, w: number, h: number): DrawRect {
  if (!Number.isFinite(aspect) || aspect <= 0) return { x: 0, y: 0, w, h };
  let rw = w;
  let rh = w / aspect;
  if (rh > h) {
    rh = h;
    rw = h * aspect;
  }
  return { x: (w - rw) / 2, y: (h - rh) / 2, w: rw, h: rh };
}

/**
 * Disegna un tratto (coordinate normalizzate → pixel CSS) con smussatura
 * quadratica sui punti intermedi: il segno resta "di mano", mai spezzato.
 * `uptoMs` limita il tratto ai punti già "scritti" (replay animato).
 */
export function drawStroke(
  ctx: CanvasRenderingContext2D,
  stroke: Stroke,
  rect: DrawRect,
  ink: string,
  uptoMs = Infinity,
) {
  const pts = stroke.points.filter((_, i) => stroke.t[i] <= uptoMs);
  if (pts.length === 0) return;
  configureBrush(ctx, ink, Math.max(1.5, stroke.width * rect.w));

  const px = (p: [number, number]) =>
    [rect.x + p[0] * rect.w, rect.y + p[1] * rect.h] as const;
  const [x0, y0] = px(pts[0]);
  if (pts.length === 1) {
    // Un singolo punto: un pallino, come una vera punta di pennarello.
    ctx.beginPath();
    ctx.arc(x0, y0, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  for (let i = 1; i < pts.length - 1; i++) {
    const [xa, ya] = px(pts[i]);
    const [xb, yb] = px(pts[i + 1]);
    ctx.quadraticCurveTo(xa, ya, (xa + xb) / 2, (ya + yb) / 2);
  }
  const [xn, yn] = px(pts[pts.length - 1]);
  ctx.lineTo(xn, yn);
  ctx.stroke();
}

/** Ridisegna da zero l'intero disegno (resize, redraw, frame di replay). */
export function drawStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: Stroke[],
  w: number,
  h: number,
  ink: string,
  opts: { uptoMs?: number; aspect?: number } = {},
) {
  const rect = opts.aspect
    ? containRect(opts.aspect, w, h)
    : { x: 0, y: 0, w, h };
  ctx.clearRect(0, 0, w, h);
  for (const s of strokes) {
    drawStroke(ctx, s, rect, ink, opts.uptoMs ?? Infinity);
  }
}

/** Segmento incrementale durante il disegno live (senza redraw completo). */
export function drawSegment(
  ctx: CanvasRenderingContext2D,
  from: [number, number],
  to: [number, number],
  w: number,
  h: number,
  ink: string,
  widthFrac: number,
) {
  configureBrush(ctx, ink, Math.max(1.5, widthFrac * w));
  ctx.beginPath();
  ctx.moveTo(from[0] * w, from[1] * h);
  ctx.lineTo(to[0] * w, to[1] * h);
  ctx.stroke();
}

/** Sincronizza le dimensioni fisiche del canvas (devicePixelRatio) e il ctx. */
export function fitCanvas(canvas: HTMLCanvasElement): {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
} | null {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  // Le dimensioni fisiche vanno confrontate come INTERI: canvas.width tronca,
  // e con dpr frazionari (mobile) un confronto col prodotto grezzo fallirebbe
  // sempre — e riassegnare width AZZERA il canvas a ogni chiamata.
  const pw = Math.max(1, Math.round(rect.width * dpr));
  const ph = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: rect.width, h: rect.height };
}
