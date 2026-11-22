import { defaultLocale, locales, type Locale } from "@/i18n/config";
import type { SectionKey, SlugMap } from "@/i18n/routing";
import az from "./az";
import en from "./en";
import ru from "./ru";
import { demoMeta, postMeta, serviceMeta } from "./meta";
import type { Demo, DemoId, LocaleContent, Post, PostBlock, Service, ServiceId } from "./types";

/**
 * Content access layer. Everything is static TypeScript today; swap these
 * functions for CMS queries later without touching components.
 */

const bundles: Record<Locale, LocaleContent> = { az, en, ru };

type Collection = "services" | "demos" | "posts";

function textFor<T extends { id: string }>(locale: Locale, key: Collection, id: string): T {
  const fromLocale = (bundles[locale][key] as unknown as T[]).find((item) => item.id === id);
  if (fromLocale) return fromLocale;
  // Fall back to the default locale so a missing translation never breaks a page.
  const fallback = (bundles[defaultLocale][key] as unknown as T[]).find((item) => item.id === id);
  if (!fallback) throw new Error(`Missing ${key} content for "${id}"`);
  return fallback;
}

/* ───────── Services ───────── */

export function getServices(locale: Locale): Service[] {
  return [...serviceMeta]
    .sort((a, b) => a.order - b.order)
    .map((meta) => ({ ...meta, ...textFor(locale, "services", meta.id) }));
}

export function getService(locale: Locale, slug: string): Service | undefined {
  return getServices(locale).find((s) => s.slug === slug);
}

export function getServiceById(locale: Locale, id: ServiceId): Service {
  return getServices(locale).find((s) => s.id === id)!;
}

/* ───────── Demo websites ───────── */

export function getDemos(locale: Locale): Demo[] {
  return [...demoMeta]
    .sort((a, b) => a.order - b.order)
    .map((meta) => ({ ...meta, ...textFor(locale, "demos", meta.id) }));
}

export function getDemo(locale: Locale, slug: string): Demo | undefined {
  return getDemos(locale).find((d) => d.slug === slug);
}

export function isDemoId(value: string): value is DemoId {
  return demoMeta.some((d) => d.id === value);
}

/* ───────── Blog ───────── */

function countWords(blocks: PostBlock[]): number {
  return blocks
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : ""))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

export function getPosts(locale: Locale): Post[] {
  const categories = bundles[locale].postCategories ?? bundles[defaultLocale].postCategories;
  return [...postMeta]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((meta) => {
      const text = textFor<Post>(locale, "posts", meta.id);
      return {
        ...meta,
        ...text,
        readingMinutes: Math.max(2, Math.ceil(countWords(text.body) / 180)),
        categoryLabel: categories[meta.category],
      };
    });
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  return getPosts(locale).find((p) => p.slug === slug);
}

export function getPostCategories(locale: Locale) {
  return bundles[locale].postCategories ?? bundles[defaultLocale].postCategories;
}

/* ───────── Slugs (for hreflang + language switcher) ───────── */

const collections: Partial<Record<SectionKey, Collection>> = {
  services: "services",
  demos: "demos",
  blog: "posts",
};

export function getSlugsFor(section: SectionKey, id: string): Record<Locale, string> {
  const key = collections[section];
  if (!key) throw new Error(`Section ${section} has no slugs`);
  return Object.fromEntries(
    locales.map((l) => [l, textFor<{ id: string; slug: string }>(l, key, id).slug]),
  ) as Record<Locale, string>;
}

export function getSlugMap(): SlugMap {
  const map: SlugMap = {};
  for (const [section, key] of Object.entries(collections) as [SectionKey, Collection][]) {
    const ids = bundles[defaultLocale][key].map((item) => item.id);
    map[section] = Object.fromEntries(ids.map((id) => [id, getSlugsFor(section, id)]));
  }
  return map;
}
