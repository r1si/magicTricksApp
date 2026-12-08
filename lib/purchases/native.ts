import type {
  EntitlementId,
  PurchaseResult,
  PurchaseService,
} from "./types";

/**
 * Implementazione NATIVA — per ora solo uno STUB.
 *
 * Qui andrà collegato il provider reale, a scelta tra:
 *   - RevenueCat (`@revenuecat/purchases-capacitor`): consigliato se si vuole
 *     gestione server-side di ricevute/abbonamenti e dashboard;
 *   - cordova-plugin-purchase: se si preferisce parlare direttamente con
 *     Google Play Billing senza servizi terzi.
 *
 * Contratto da rispettare qualunque sia il provider:
 *   - mappare i prodotti/subscription dello store su `Product`;
 *   - derivare gli `EntitlementId` dallo stato del provider (non hardcodarli);
 *   - emettere `onChange` a ogni aggiornamento (acquisto, refund, scadenza);
 *   - NON far crashare l'app se lo store non è raggiungibile: degradare a
 *     "nessun entitlement" e riprovare al prossimo avvio.
 */
export function createNativePurchaseService(): PurchaseService {
  const listeners = new Set<(entitlements: EntitlementId[]) => void>();

  return {
    async getEntitlements() {
      // TODO(iap): inizializzare l'SDK del provider (una sola volta) e
      // restituire gli entitlement attivi dell'utente.
      // Finché lo store non è collegato: nessuno sblocco.
      return [];
    },

    async getProducts() {
      // TODO(iap): caricare il catalogo dallo store (id prodotto definiti in
      // Play Console) e mapparlo su `Product`.
      return [];
    },

    async purchase(productId: string): Promise<PurchaseResult> {
      // TODO(iap): avviare il flusso di acquisto del provider per `productId`,
      // verificare l'esito e notificare i listener con i nuovi entitlement.
      void productId;
      return {
        status: "error",
        message: "Acquisti non ancora disponibili in questa build.",
      };
    },

    async restore() {
      // TODO(iap): invocare il restore del provider e riallineare gli
      // entitlement (poi notificare i listener).
      return [];
    },

    onChange(listener) {
      // TODO(iap): agganciare qui gli eventi del provider (es. il listener
      // "customerInfo updated" di RevenueCat) e propagarli ai subscriber.
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
