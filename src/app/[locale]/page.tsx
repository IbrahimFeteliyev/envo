import type { Metadata } from "next";
import { BlogPreview } from "@/components/sections/blog-preview";
import { ClientsMarquee } from "@/components/sections/clients-marquee";
import { CtaBlock } from "@/components/sections/cta-block";
import { Faq } from "@/components/sections/faq";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { Testimonials } from "@/components/sections/testimonials";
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

export default async function HomePage() {
  const t = await getDictionary();
  return (
    <>
      <Hero />
      <ClientsMarquee title={t.home.clients.title} />
      <ServicesShowcase />
      <FeaturedProjects />
      <WhyUs />
      <Process />
      <Testimonials />
      <BlogPreview />
      <Faq />
      <CtaBlock />
    </>
  );
}
