import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { isLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/az";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  az: () => import("./dictionaries/az").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
  ru: () => import("./dictionaries/ru").then((m) => m.default),
};

/** Current locale from the `[locale]` root segment (Server Components only). */
export async function getLocale(): Promise<Locale> {
  const value = await rootLocale();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return loaders[locale ?? (await getLocale())]();
}

/** Locale + dictionary in one call — the usual entry point for server sections. */
export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: await getDictionary(locale) };
}

export type { Dictionary };
