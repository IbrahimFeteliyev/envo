import { LayoutTemplate, MessageCircle } from "lucide-react";
import { Magnetic } from "@/components/motion/interactive";
import { Reveal } from "@/components/motion/reveal";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { Capsule, GlassCube, Orb, Ring } from "@/components/visuals/shapes";
import { siteConfig } from "@/config/site";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";

export async function CtaBlock({ title, text }: { title?: string; text?: string }) {
  const { locale, t } = await getI18n();
  const c = t.ctaBlock;

  return (
    <section className="defer-render px-3 py-6 md:px-5" aria-labelledby="cta-title">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-white md:px-12 md:py-28">
        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-[0.12] invert [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
        <div aria-hidden="true" className="absolute left-1/2 top-full size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.55),transparent)]" />

        {/* 3D accents */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden text-[12px] md:block">
          <Orb className="absolute left-[7%] top-[16%] size-24 animate-float" />
          <Ring className="absolute right-[8%] top-[12%] size-36 animate-float-slow" color="#7c5cff" thickness="26%" />
          <GlassCube size={6} className="absolute bottom-[14%] right-[14%]" />
          <Capsule className="absolute bottom-[18%] left-[10%] h-9 w-28 -rotate-[28deg]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <Eyebrow tone="light">{c.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="cta-title" className="text-display mt-6 text-[clamp(2.6rem,6.4vw,5.75rem)]!">
              <AccentText text={title ?? c.title} accentClassName="text-accent" />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lead mx-auto mt-7 max-w-2xl text-white/65">{text ?? c.text}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic>
              <ButtonLink href={href(locale, "contact")} variant="accent" size="lg" arrow>
                {c.primary}
              </ButtonLink>
            </Magnetic>
            {/* WhatsApp only once Envo confirms the number; otherwise point to the demo gallery. */}
            {siteConfig.whatsapp ? (
              <ButtonAnchor
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-light"
                size="lg"
                icon={<MessageCircle className="size-5" aria-hidden="true" />}
              >
                {c.whatsapp}
              </ButtonAnchor>
            ) : (
              <ButtonLink
                href={href(locale, "demos")}
                variant="outline-light"
                size="lg"
                icon={<LayoutTemplate className="size-5" aria-hidden="true" />}
              >
                {c.secondary}
              </ButtonLink>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
