// Lingue supportate dall'app. La lingua si risolve così:
//   1. preferenza esplicita salvata dall'utente (menu lingua in Home);
//   2. altrimenti "auto": si abbina la lingua del dispositivo (navigator.languages);
//   3. fallback: inglese.
// I dizionari vivono in ./dictionaries/<locale>.ts e si caricano on-demand
// (import dinamico → chunk separati, compatibile con l'export statico).

export const LOCALES = [
  "en",
  "es-419",
  "pt-BR",
  "hi-IN",
  "id-ID",
  "ar",
  "tr-TR",
  "fil-PH",
  "de-DE",
  "it-IT",
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Preferenza dell'utente: una lingua fissa oppure quella del dispositivo. */
export type LocalePreference = Locale | "auto";

/** Lingue scritte da destra a sinistra (dir="rtl" su <html>). */
export const RTL_LOCALES: ReadonlySet<Locale> = new Set(["ar"] as Locale[]);

/** Nome nativo di ogni lingua, per il menu di selezione. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  "es-419": "Español (Latinoamérica)",
  "pt-BR": "Português (Brasil)",
  "hi-IN": "हिन्दी",
  "id-ID": "Bahasa Indonesia",
  ar: "العربية",
  "tr-TR": "Türkçe",
  "fil-PH": "Filipino",
  "de-DE": "Deutsch",
  "it-IT": "Italiano",
};

// Lingua base (prima del trattino) → locale supportato.
const BASE_MAP: Record<string, Locale> = {
  en: "en",
  es: "es-419",
  pt: "pt-BR",
  hi: "hi-IN",
  id: "id-ID",
  in: "id-ID", // codice legacy di Android/Java per l'indonesiano
  ar: "ar",
  tr: "tr-TR",
  fil: "fil-PH",
  tl: "fil-PH", // tagalog → filipino
  de: "de-DE",
  it: "it-IT",
};

/**
 * Abbina le lingue del dispositivo (in ordine di preferenza) a un locale
 * supportato. Prova prima il match esatto, poi la lingua base.
 */
export function matchLocale(requested: readonly string[]): Locale {
  for (const tag of requested) {
    const exact = LOCALES.find(
      (l) => l.toLowerCase() === tag.toLowerCase(),
    );
    if (exact) return exact;
    const base = tag.split("-")[0].toLowerCase();
    if (BASE_MAP[base]) return BASE_MAP[base];
  }
  return DEFAULT_LOCALE;
}
