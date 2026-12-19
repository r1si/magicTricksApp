"use client";

import { useEffect, useRef } from "react";
import type { OutDrawing } from "../logic/strokes";
import { drawStrokes, fitCanvas, inkColor } from "../logic/render";

// Renderer di un out registrato. Due modalità:
//  • "static"  — il disegno è già lì (variante A della rivelazione, §5.3);
//  • "replay"  — il disegno si ri-disegna da solo, accelerato: conserva
//    l'imperfezione della mano del mago. Con prefers-reduced-motion si
//    ricade sempre su "static".

type Props = {
  out: OutDrawing;
  mode?: "static" | "replay";
  /** Durata del replay (il tempo originale viene ricampionato qui dentro). */
  replayMs?: number;
  className?: string;
};

export function OutCanvas({
  out,
  mode = "static",
  replayMs = 600,
  className = "",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ink = inkColor(canvas);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const animate = mode === "replay" && !reduceMotion && out.durationMs > 0;

    const drawAt = (uptoMs: number) => {
      const fitted = fitCanvas(canvas);
      if (!fitted) return;
      drawStrokes(fitted.ctx, out.strokes, fitted.w, fitted.h, ink, {
        uptoMs,
        aspect: out.aspect,
      });
    };

    // Istante (virtuale) fin qui disegnato: il resize ridisegna lo stesso
    // punto del replay, mai il disegno completo in anticipo.
    let current = animate ? 0 : Infinity;
    let raf = 0;
    if (animate) {
      const start = performance.now();
      const scale = out.durationMs / replayMs;
      const tick = (t: number) => {
        const virtual = (t - start) * scale;
        current = virtual < out.durationMs ? virtual : Infinity;
        drawAt(current);
        if (virtual < out.durationMs) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    } else {
      drawAt(Infinity);
    }

    // Su resize si ridisegna alle nuove dimensioni, allo stesso istante.
    const observer = new ResizeObserver(() => drawAt(current));
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [out, mode, replayMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
