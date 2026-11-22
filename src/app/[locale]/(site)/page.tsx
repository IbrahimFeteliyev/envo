import type { Metadata } from "next";
import { BlogPreview } from "@/components/sections/blog-preview";
import { CtaBlock } from "@/components/sections/cta-block";
import { DemoGallery } from "@/components/sections/demo-gallery";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { WhyUs } from "@/components/sections/why-us";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({
    locale,
    route: "home",
    title: t.meta.home.title,
    description: t.meta.home.description,
    absoluteTitle: true,
  });
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <DemoGallery />
      <HowWeWork />
      <WhyUs />
      <BlogPreview />
      <Faq />
      <CtaBlock />
    </>
  );
}
