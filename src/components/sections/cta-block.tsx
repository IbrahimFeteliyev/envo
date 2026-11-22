import { LayoutTemplate, MessageCircle } from "lucide-react";
import { Magnetic } from "@/components/motion/interactive";
import { Reveal } from "@/components/motion/reveal";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { getServices } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";

export async function CtaBlock({ title, text }: { title?: string; text?: string }) {
  const { locale, t } = await getI18n();
  const c = t.ctaBlock;
  const services = getServices(locale);
  // Small UI cards for the three directions, placed around the headline on wide screens.
  const spots = ["left-[6%] top-[14%] -rotate-[5deg] animate-float", "right-[6%] top-[18%] rotate-[4deg] animate-float-slow", "bottom-[12%] right-[11%] -rotate-[3deg] animate-float"];

  return (
    <section className="defer-render px-3 py-6 md:px-5" aria-labelledby="cta-title">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-white md:px-12 md:py-28">
        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-[0.12] invert [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
        <div aria-hidden="true" className="absolute left-1/2 top-full size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.55),transparent)]" />

        {/* What Envo builds: website, mobile app, CRM/ERP */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
          {services.map((s, i) => (
            <div key={s.id} className={`absolute w-48 rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10 backdrop-blur-sm ${spots[i % spots.length]}`}>
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg bg-white/10 text-white">
                  <Icon name={s.icon} className="size-4" />
                </span>
                <span className="text-sm font-medium text-white/85">{s.shortTitle}</span>
              </div>
              <div className="mt-3 space-y-1.5">
                <span className="block h-1.5 w-4/5 rounded-full bg-white/20" />
                <span className="block h-1.5 w-1/2 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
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
