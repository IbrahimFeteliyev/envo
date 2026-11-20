import { defaultLocale, locales, type Locale } from "@/i18n/config";
import type { SectionKey, SlugMap } from "@/i18n/routing";
import az from "./az";
import en from "./en";
import ru from "./ru";
import { postMeta, projectMeta, serviceMeta, teamMeta } from "./meta";
import type {
  LocaleContent,
  Post,
  PostBlock,
  Project,
  Service,
  ServiceId,
  TeamMember,
} from "./types";

/**
 * Content access layer. Everything is static TypeScript today; swap these
 * functions for CMS queries later without touching components.
 */

const bundles: Record<Locale, LocaleContent> = { az, en, ru };

function textFor<T extends { id: string }>(
  locale: Locale,
  key: "services" | "projects" | "posts" | "team",
  id: string,
): T {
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

/* ───────── Projects ───────── */

export function getProjects(
  locale: Locale,
  filter: { service?: ServiceId; featured?: boolean } = {},
): Project[] {
  return [...projectMeta]
    .sort((a, b) => a.order - b.order)
    .filter((p) => (filter.service ? p.service === filter.service : true))
    .filter((p) => (filter.featured === undefined ? true : p.featured === filter.featured))
    .map((meta) => ({ ...meta, ...textFor(locale, "projects", meta.id) }));
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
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

/* ───────── Team ───────── */

export function getTeam(locale: Locale): TeamMember[] {
  return teamMeta.map((meta) => ({ ...meta, ...textFor(locale, "team", meta.id) }));
}

export function getTeamMember(locale: Locale, id: string): TeamMember | undefined {
  return getTeam(locale).find((m) => m.id === id);
}

/* ───────── Slugs (for hreflang + language switcher) ───────── */

const collections: Partial<Record<SectionKey, "services" | "projects" | "posts">> = {
  services: "services",
  projects: "projects",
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
  for (const [section, key] of Object.entries(collections) as [SectionKey, "services" | "projects" | "posts"][]) {
    const ids = bundles[defaultLocale][key].map((item) => item.id);
    map[section] = Object.fromEntries(ids.map((id) => [id, getSlugsFor(section, id)]));
  }
  return map;
}
