import type { MetadataRoute } from "next";
import { getPosts, getProjects, getServices, getSlugsFor } from "@/content";
import { defaultLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { alternatesFor, sectionKeys, type RouteKey } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/utils";

/** Multilingual sitemap with hreflang alternates for every URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = getPosts(defaultLocale)[0]?.date ?? "2026-01-01";

  const entry = (
    route: RouteKey,
    opts: { slugs?: Record<Locale, string>; lastModified: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] },
  ): MetadataRoute.Sitemap => {
    const paths = alternatesFor(route, opts.slugs);
    const languages = Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, absoluteUrl(paths[l])]));
    return locales.map((l) => ({
      url: absoluteUrl(paths[l]),
      lastModified: opts.lastModified,
      changeFrequency: opts.changeFrequency,
      priority: l === defaultLocale ? opts.priority : Math.max(0.1, opts.priority - 0.1),
      alternates: { languages: { ...languages, "x-default": absoluteUrl(paths[defaultLocale]) } },
    }));
  };

  return [
    ...entry("home", { lastModified: latestPost, priority: 1, changeFrequency: "weekly" }),
    ...sectionKeys.flatMap((section) =>
      entry(section, {
        lastModified: latestPost,
        priority: section === "services" ? 0.9 : 0.7,
        changeFrequency: section === "blog" ? "weekly" : "monthly",
      }),
    ),
    ...getServices(defaultLocale).flatMap((s) =>
      entry("services", { slugs: getSlugsFor("services", s.id), lastModified: latestPost, priority: 0.9, changeFrequency: "monthly" }),
    ),
    ...getProjects(defaultLocale).flatMap((p) =>
      entry("projects", { slugs: getSlugsFor("projects", p.id), lastModified: `${p.year}-12-01`, priority: 0.6, changeFrequency: "yearly" }),
    ),
    ...getPosts(defaultLocale).flatMap((p) =>
      entry("blog", { slugs: getSlugsFor("blog", p.id), lastModified: p.updated ?? p.date, priority: 0.6, changeFrequency: "monthly" }),
    ),
  ];
}
