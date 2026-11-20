import { getProject, getProjects } from "@/content";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Naxis — case study";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "az";
  const t = await getDictionary(locale);
  const project = getProject(locale, slug);
  return renderOg({
    eyebrow: project ? `${t.nav.projects} · ${project.client}` : t.nav.projects,
    title: project?.title ?? t.nav.projects,
    accent: project?.visual.brand,
    tone: project?.visual.surface,
  });
}

export function generateStaticParams() {
  return locales.flatMap((locale) => getProjects(locale).map((item) => ({ locale, slug: item.slug })));
}
