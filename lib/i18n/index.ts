export {
  LOCALES,
  LOCALE_NAMES,
  DEFAULT_LOCALE,
  RTL_LOCALES,
  matchLocale,
  type Locale,
  type LocalePreference,
} from "./config";
export { LocaleProvider, useI18n, useDict } from "./LocaleProvider";
export { Rich, fmt } from "./Rich";
export type { Dictionary } from "./dictionaries/it-IT";
