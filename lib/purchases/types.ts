// Astrazione neutra per acquisti in-app ed entitlement.
//
// Il resto dell'app deve dipendere SOLO da queste interfacce (via
// `getPurchaseService()` o l'hook `useEntitlements`): il provider concreto
// (RevenueCat, cordova-plugin-purchase, …) si innesta in `native.ts` senza
// toccare giochi o UI.

/**
 * Funzionalità sbloccabili. Aggiungere qui i nuovi entitlement man mano che
 * nascono (es. singoli trucchi, bundle, abbonamento).
 */
export type EntitlementId = "premium";

/** Tutti gli entitlement esistenti (il mock li concede in blocco). */
export const ALL_ENTITLEMENTS: readonly EntitlementId[] = ["premium"];

/** Prodotto acquistabile, con i testi già localizzati dallo store. */
export interface Product {
  id: string;
  title: string;
  description: string;
  /** Prezzo formattato dallo store (es. "4,99 €"). */
  price: string;
}

export type PurchaseResult =
  | { status: "success"; entitlements: EntitlementId[] }
  | { status: "cancelled" }
  | { status: "error"; message: string };

export interface PurchaseService {
  /** Entitlement attualmente attivi per l'utente. */
  getEntitlements(): Promise<EntitlementId[]>;
  /** Catalogo prodotti per la UI del paywall. */
  getProducts(): Promise<Product[]>;
  /** Avvia il flusso di acquisto dello store per un prodotto. */
  purchase(productId: string): Promise<PurchaseResult>;
  /** Ripristina gli acquisti precedenti (richiesto dalle policy degli store). */
  restore(): Promise<EntitlementId[]>;
  /**
   * Sottoscrive i cambi di entitlement (acquisti, refund, scadenze).
   * Ritorna la funzione di unsubscribe.
   */
  onChange(listener: (entitlements: EntitlementId[]) => void): () => void;
}
