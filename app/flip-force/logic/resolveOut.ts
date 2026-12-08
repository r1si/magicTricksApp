// Mappatura trigger → out (specs Flip Force §5.2). Pura e testabile: nessuna
// dipendenza dai sensori o dallo store. Il tocco durante il flip seleziona il
// "set B" (§3.6); un gesto ambiguo cade sempre sull'out di DEFAULT — mai un
// errore in scena.

import type { FlipDirection, FlipResult } from "@/lib/sensors/flipForceEngine";

export const DIRECTIONS: FlipDirection[] = ["TOP", "RIGHT", "BOTTOM", "LEFT"];

export type TriggerKey = FlipDirection | `${FlipDirection}_TOUCH` | "DEFAULT";

/** Tabella direzione → id dell'out; le voci mancanti cadono su DEFAULT. */
export type OutMapping = Partial<Record<TriggerKey, string>>;

export function triggerKey(result: FlipResult): TriggerKey {
  if (!result.direction) return "DEFAULT";
  return result.touch ? `${result.direction}_TOUCH` : result.direction;
}

/**
 * Risolve l'out da mostrare. Ordine dei fallback: variante touch → direzione
 * base (se il set B non è mappato il tocco è innocuo) → DEFAULT → null (nessun
 * out registrato: il chiamante mostra il foglio bianco).
 */
export function resolveOutId(
  mapping: OutMapping,
  result: FlipResult,
): string | null {
  const key = triggerKey(result);
  const exact = mapping[key];
  if (exact) return exact;
  const base = result.direction ? mapping[result.direction] : undefined;
  if (base) return base;
  return mapping.DEFAULT ?? null;
}
