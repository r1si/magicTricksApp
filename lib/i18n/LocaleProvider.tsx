"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  RTL_LOCALES,
  matchLocale,
  type Locale,
  type LocalePreference,
} from "./config";
import { useLocalePreferenceStore } from "./store";
import enDict from "./dictionaries/en";
import type { Dictionary } from "./dictionaries/it-IT";

// Dizionari on-demand: ogni lingua è un chunk separato, scaricato (e poi
// cacheato) solo quando serve. L'inglese è nel bundle come fallback sincrono.
const LOADERS: Record<Locale, () => Promise<{ default: Dictionary }>> = {
  en: () => import("./dictionaries/en"),
  "es-419": () => import("./dictionaries/es-419"),
  "pt-BR": () => import("./dictionaries/pt-BR"),
  "hi-IN": () => import("./dictionaries/hi-IN"),
  "id-ID": () => import("./dictionaries/id-ID"),
  ar: () => import("./dictionaries/ar"),
  "tr-TR": () => import("./dictionaries/tr-TR"),
  "fil-PH": () => import("./dictionaries/fil-PH"),
  "de-DE": () => import("./dictionaries/de-DE"),
  "it-IT": () => import("./dictionaries/it-IT"),
};

const cache = new Map<Locale, Dictionary>([["en", enDict]]);

type I18nContextValue = {
  /** Lingua effettiva in uso (già risolta da "auto"). */
  locale: Locale;
  /** Dizionario della lingua in uso. */
  dict: Dictionary;
  /** Preferenza salvata ("auto" o una lingua fissa). */
  preference: LocalePreference;
  setPreference: (v: LocalePreference) => void;
};

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  dict: enDict,
  preference: "auto",
  setPreference: () => {},
});

/** Lingua del dispositivo (solo client). */
function deviceLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  return matchLocale(navigator.languages ?? [navigator.language]);
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const preference = useLocalePreferenceStore((s) => s.preference);
  const setPreference = useLocalePreferenceStore((s) => s.setPreference);

  // Primo render (prerender statico + idratazione) sempre in DEFAULT_LOCALE:
  // la lingua reale si risolve al mount, così non c'è mismatch di idratazione.
  const [resolved, setResolved] = useState<Locale>(DEFAULT_LOCALE);
  const [dict, setDict] = useState<Dictionary>(enDict);

  useEffect(() => {
    const target = preference === "auto" ? deviceLocale() : preference;
    let cancelled = false;

    const apply = (locale: Locale, d: Dictionary) => {
      if (cancelled) return;
      setResolved(locale);
      setDict(d);
    };

    const cached = cache.get(target);
    if (cached) {
      apply(target, cached);
    } else {
      LOADERS[target]()
        .then((m) => {
          cache.set(target, m.default);
          apply(target, m.default);
        })
        .catch(() => {
          // Chunk non caricabile (offline al primo uso della lingua): fallback.
          apply(DEFAULT_LOCALE, enDict);
        });
    }

    // Se la preferenza è "auto", segui i cambi lingua del dispositivo.
    if (preference !== "auto") return () => void (cancelled = true);
    const onChange = () => {
      const next = deviceLocale();
      const d = cache.get(next);
      if (d) {
        apply(next, d);
      } else {
        LOADERS[next]().then((m) => {
          cache.set(next, m.default);
          apply(next, m.default);
        });
      }
    };
    window.addEventListener("languagechange", onChange);
    return () => {
      cancelled = true;
      window.removeEventListener("languagechange", onChange);
    };
  }, [preference]);

  // <html lang> e direzione di scrittura (arabo → rtl) seguono la lingua.
  useEffect(() => {
    document.documentElement.lang = resolved;
    document.documentElement.dir = RTL_LOCALES.has(resolved) ? "rtl" : "ltr";
  }, [resolved]);

  const value = useMemo(
    () => ({ locale: resolved, dict, preference, setPreference }),
    [resolved, dict, preference, setPreference],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Accesso a lingua e dizionario correnti. */
export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}

/** Scorciatoia: solo il dizionario. */
export function useDict(): Dictionary {
  return useContext(I18nContext).dict;
}
