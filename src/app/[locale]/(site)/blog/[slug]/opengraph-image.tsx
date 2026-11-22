import { getPost, getPosts } from "@/content";
import { siteConfig } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${siteConfig.name} — blog`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "az";
  const t = await getDictionary(locale);
  const post = getPost(locale, slug);
  return renderOg({
    eyebrow: post ? `${t.nav.blog} · ${post.categoryLabel}` : t.nav.blog,
    title: post?.title ?? t.nav.blog,
    accent: post?.cover.from,
    tone: post?.cover.to,
  });
}

export function generateStaticParams() {
  return locales.flatMap((locale) => getPosts(locale).map((item) => ({ locale, slug: item.slug })));
}
