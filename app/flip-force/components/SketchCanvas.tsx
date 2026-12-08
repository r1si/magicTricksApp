"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { Stroke, StrokePoint } from "../logic/strokes";
import { drawSegment, drawStrokes, fitCanvas, inkColor } from "../logic/render";

// Canvas di disegno a mano libera. Renderizza i tratti in tempo reale e li
// registra in formato vettoriale normalizzato. Due consumatori:
//  • la scena (finto scarabocchio: i dati si buttano, restano i metadati);
//  • l'editor degli out nel dossier (i dati si salvano).

const DEFAULT_WIDTH = 0.014; // frazione della larghezza del foglio

export type SketchCanvasHandle = {
  clear: () => void;
  getStrokes: () => Stroke[];
  /** Durata dello scarabocchio: dal primo tratto all'ultimo punto. */
  getDurationMs: () => number;
  /** Proporzioni correnti del foglio (w/h), da salvare con l'out. */
  getAspect: () => number;
};

type Props = {
  className?: string;
  /** Chiamato a ogni tratto completato (lista aggiornata). */
  onStrokesChange?: (strokes: Stroke[]) => void;
};

export const SketchCanvas = forwardRef<SketchCanvasHandle, Props>(
  function SketchCanvas({ className = "", onStrokesChange }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const strokes = useRef<Stroke[]>([]);
    const current = useRef<Stroke | null>(null);
    const lastPoint = useRef<StrokePoint | null>(null);
    const t0 = useRef<number | null>(null);
    const lastT = useRef(0);
    const ink = useRef("#0e4d34");

    const redraw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const fitted = fitCanvas(canvas);
      if (!fitted) return;
      const all = current.current
        ? [...strokes.current, current.current]
        : strokes.current;
      drawStrokes(fitted.ctx, all, fitted.w, fitted.h, ink.current);
    };

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      ink.current = inkColor(canvas);
      const observer = new ResizeObserver(redraw);
      observer.observe(canvas);
      return () => observer.disconnect();
    }, []);

    useImperativeHandle(ref, () => ({
      clear() {
        strokes.current = [];
        current.current = null;
        lastPoint.current = null;
        t0.current = null;
        lastT.current = 0;
        redraw();
        onStrokesChange?.([]);
      },
      getStrokes: () => strokes.current,
      getDurationMs: () => lastT.current,
      getAspect: () => {
        const rect = canvasRef.current?.getBoundingClientRect();
        return rect && rect.height > 0 ? rect.width / rect.height : 1;
      },
    }));

    const toPoint = (e: React.PointerEvent): StrokePoint => {
      const rect = canvasRef.current!.getBoundingClientRect();
      return [
        Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
        Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
      ];
    };

    const now = () => {
      if (t0.current === null) t0.current = performance.now();
      const t = Math.round(performance.now() - t0.current);
      lastT.current = t;
      return t;
    };

    const onPointerDown = (e: React.PointerEvent) => {
      if (!e.isPrimary) {
        // Secondo dito (es. gesto di uscita a due dita): il tratto in corso
        // era involontario, si annulla senza committarlo.
        current.current = null;
        lastPoint.current = null;
        redraw();
        return;
      }
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.setPointerCapture(e.pointerId);
      const p = toPoint(e);
      current.current = { points: [p], t: [now()], width: DEFAULT_WIDTH };
      lastPoint.current = p;
      const fitted = fitCanvas(canvas);
      if (fitted) {
        drawSegment(
          fitted.ctx,
          p,
          p,
          fitted.w,
          fitted.h,
          ink.current,
          DEFAULT_WIDTH,
        );
      }
    };

    const onPointerMove = (e: React.PointerEvent) => {
      if (!e.isPrimary || !current.current || !lastPoint.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const p = toPoint(e);
      current.current.points.push(p);
      current.current.t.push(now());
      const fitted = fitCanvas(canvas);
      if (fitted) {
        drawSegment(
          fitted.ctx,
          lastPoint.current,
          p,
          fitted.w,
          fitted.h,
          ink.current,
          DEFAULT_WIDTH,
        );
      }
      lastPoint.current = p;
    };

    const onPointerUp = (e: React.PointerEvent) => {
      if (!e.isPrimary || !current.current) return;
      strokes.current = [...strokes.current, current.current];
      current.current = null;
      lastPoint.current = null;
      onStrokesChange?.(strokes.current);
    };

    return (
      <canvas
        ref={canvasRef}
        className={`h-full w-full touch-none ${className}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      />
    );
  },
);
