import {
  ALL_ENTITLEMENTS,
  type PurchaseResult,
  type PurchaseService,
} from "./types";

/**
 * Implementazione MOCK per web e sviluppo (`npm run dev` nel browser).
 *
 * Concede TUTTI gli entitlement senza contattare alcuno store: così l'intera
 * app resta esplorabile durante lo sviluppo e il flusso web non dipende mai
 * da SDK nativi.
 */
export function createMockPurchaseService(): PurchaseService {
  return {
    async getEntitlements() {
      return [...ALL_ENTITLEMENTS];
    },

    async getProducts() {
      return [
        {
          id: "mock.premium",
          title: "Premium (mock)",
          description: "Tutto sbloccato — solo sviluppo/web.",
          price: "0,00 €",
        },
      ];
    },

    async purchase(): Promise<PurchaseResult> {
      return { status: "success", entitlements: [...ALL_ENTITLEMENTS] };
    },

    async restore() {
      return [...ALL_ENTITLEMENTS];
    },

    onChange() {
      // Gli entitlement del mock non cambiano mai: niente da notificare.
      return () => {};
    },
  };
}
