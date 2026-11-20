import { ProcessRail } from "@/components/motion/scroll-effects";
import { Reveal } from "@/components/motion/reveal";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { GlassCube, Ring } from "@/components/visuals/shapes";
import type { Step } from "@/content/types";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";

/** Dark "moment" of the page: sticky intro + scroll-driven process rail. */
export async function Process({
  steps,
  eyebrow,
  title,
  subtitle,
}: {
  steps?: Step[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const { locale, t } = await getI18n();
  const p = t.home.process;

  return (
    <section id="process" className="defer-render px-3 py-6 md:px-5" aria-labelledby="process-title">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink py-20 text-white md:py-28 lg:py-32">
        <div aria-hidden="true" className="absolute -left-40 top-20 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.28),transparent)]" />
        <div aria-hidden="true" className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(109_74_255/0.25),transparent)]" />

        <div className="container-x relative grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <Eyebrow tone="light">{eyebrow ?? p.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 id="process-title" className="text-h2 mt-5">
                  <AccentText text={title ?? p.title} accentClassName="text-accent" />
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lead mt-5 max-w-md text-white/60">{subtitle ?? p.subtitle}</p>
              </Reveal>
              <Reveal delay={0.15} className="mt-10 hidden lg:block">
                <ButtonLink href={href(locale, "contact")} variant="light" arrow>
                  {t.cta.discussProject}
                </ButtonLink>
              </Reveal>
              <div aria-hidden="true" className="relative mt-16 hidden h-48 text-[12px] lg:block">
                <Ring className="absolute left-0 top-0 size-40" color="#ff4b2b" thickness="22%" />
                <GlassCube size={7} className="absolute left-44 top-16" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessRail steps={steps ?? p.steps} />
            <div className="mt-12 lg:hidden">
              <ButtonLink href={href(locale, "contact")} variant="light" arrow>
                {t.cta.discussProject}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
