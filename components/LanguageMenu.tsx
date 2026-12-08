"use client";

import { useEffect, useRef, useState } from "react";
import {
  LOCALES,
  LOCALE_NAMES,
  useI18n,
  type LocalePreference,
} from "@/lib/i18n";

/**
 * Impostazione globale della lingua (in alto nella Home). Trigger discreto —
 * il codice lingua in mono, come le altre micro-etichette del sipario — che
 * apre un menu keyline: "Automatica (dispositivo)" + le 10 lingue col loro
 * nome nativo. La scelta persiste (localStorage) e vale per tutta l'app.
 */
export function LanguageMenu() {
  const { locale, dict, preference, setPreference } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Chiudi cliccando fuori o con Escape (stesso pattern del SecretFab).
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (v: LocalePreference) => {
    setPreference(v);
    setOpen(false);
  };

  const entries: { value: LocalePreference; name: string; hint?: string }[] = [
    {
      value: "auto",
      name: dict.language.auto,
      hint: LOCALE_NAMES[locale],
    },
    ...LOCALES.map((l) => ({ value: l as LocalePreference, name: LOCALE_NAMES[l] })),
  ];

  return (
    <div ref={rootRef} className="relative -mb-6 flex justify-end">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={dict.language.menuLabel}
        onClick={() => setOpen((v) => !v)}
        className="text-ivory-50/55 hover:text-ivory-50 hover:border-ivory-50/40 border-ivory-50/20 inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[0.65rem] tracking-wider uppercase transition-colors"
      >
        {locale}
        <span aria-hidden className="text-[0.55rem]">
          ▾
        </span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={dict.language.menuLabel}
          className="animate-card-in keyline absolute top-10 right-0 z-40 max-h-80 w-60 origin-top-right overflow-y-auto p-2"
        >
          <p className="text-gold-500/90 px-2 pt-1 pb-2 font-mono text-[0.65rem] tracking-wider uppercase">
            {dict.language.label}
          </p>
          <ul className="flex flex-col">
            {entries.map((e) => {
              const selected = preference === e.value;
              return (
                <li key={e.value}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => choose(e.value)}
                    className="hover:bg-ivory-50/10 flex w-full items-center justify-between gap-3 rounded-md p-2 text-left transition-colors"
                  >
                    <span className="flex flex-col">
                      <span
                        className={`text-sm ${
                          selected ? "text-gold-300" : "text-ivory-50/85"
                        }`}
                      >
                        {e.name}
                      </span>
                      {e.hint && (
                        <span className="text-ivory-50/45 text-xs">
                          {e.hint}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className={`text-xs ${
                        selected ? "text-gold-500" : "text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
