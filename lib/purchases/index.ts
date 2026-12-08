import { Capacitor } from "@capacitor/core";
import { createMockPurchaseService } from "./mock";
import { createNativePurchaseService } from "./native";
import type { PurchaseService } from "./types";

export type {
  EntitlementId,
  Product,
  PurchaseResult,
  PurchaseService,
} from "./types";
export { ALL_ENTITLEMENTS } from "./types";

let instance: PurchaseService | undefined;

/**
 * Punto d'ingresso unico per gli acquisti. Sceglie l'implementazione in base
 * alla piattaforma:
 *   - browser (web, `npm run dev`, PWA): mock con tutto sbloccato;
 *   - app nativa (Capacitor): stub del provider reale (vedi `native.ts`).
 *
 * Chiamare solo lato client (event handler, effetti, queryFn): non istanziare
 * durante il render server/prerender.
 */
export function getPurchaseService(): PurchaseService {
  instance ??= Capacitor.isNativePlatform()
    ? createNativePurchaseService()
    : createMockPurchaseService();
  return instance;
}
