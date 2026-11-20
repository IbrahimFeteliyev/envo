import { clsx, type ClassValue } from "clsx";
import { siteConfig } from "@/config/site";
import { localeMeta, type Locale } from "@/i18n/config";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00Z`));
}

/** Stable, URL-safe id for headings (supports Azerbaijani + Cyrillic letters). */
export function slugify(input: string) {
  return input
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ə/g, "e")
    .replace(/ı/g, "i")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}
