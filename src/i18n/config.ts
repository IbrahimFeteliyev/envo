/**
 * Locale configuration. Azerbaijani is the primary language and is served
 * without a URL prefix (`/xidmetler`), other locales are prefixed (`/en/services`).
 * To add a locale: extend `locales`, `localeMeta`, add a dictionary in
 * `src/i18n/dictionaries`, a content folder in `src/content`, and the
 * localized path segments in `src/i18n/routing.ts`.
 */
export const locales = ["az", "en", "ru"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "az";

export const localeMeta: Record<
  Locale,
  { label: string; short: string; htmlLang: string; ogLocale: string; intl: string }
> = {
  az: { label: "Azərbaycanca", short: "AZ", htmlLang: "az", ogLocale: "az_AZ", intl: "az-AZ" },
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US", intl: "en-GB" },
  ru: { label: "Русский", short: "RU", htmlLang: "ru", ogLocale: "ru_RU", intl: "ru-RU" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
