import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LocalePreference } from "./config";

// Preferenza di lingua dell'utente (impostazione globale, menu in Home).
// "auto" = segui la lingua del dispositivo. Persiste in localStorage.

type LocalePreferenceState = {
  preference: LocalePreference;
  setPreference: (v: LocalePreference) => void;
};

export const useLocalePreferenceStore = create<LocalePreferenceState>()(
  persist(
    (set) => ({
      preference: "auto",
      setPreference: (preference) => set({ preference }),
    }),
    { name: "app:locale" },
  ),
);
