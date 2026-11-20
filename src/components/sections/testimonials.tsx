import { TestimonialsSlider } from "@/components/motion/scroll-effects";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { getProjects } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";

export async function Testimonials() {
  const { locale, t } = await getI18n();
  const items = getProjects(locale)
    .filter((p) => p.testimonial)
    .map((p) => ({
      quote: p.testimonial!.quote,
      author: p.testimonial!.author,
      role: p.testimonial!.role,
      client: p.client,
      result: p.results[0],
      color: p.visual.brand,
    }));

  return (
    <Section id="testimonials" className="defer-render">
      <div className="container-x">
        <SectionHeader eyebrow={t.home.testimonials.eyebrow} title={t.home.testimonials.title} />
        <Reveal className="mt-14 md:mt-16">
          <TestimonialsSlider items={items} />
        </Reveal>
      </div>
    </Section>
  );
}
