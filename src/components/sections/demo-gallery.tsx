import { DemoCard } from "@/components/cards/demo-card";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { getDemos } from "@/content";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getI18n } from "@/i18n/get-dictionary";
import { briefHref, href } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Grid of demo website cards (home section + demo gallery page). */
export function DemoGrid({
  locale,
  t,
  headingLevel = "h3",
}: {
  locale: Locale;
  t: Dictionary;
  headingLevel?: "h2" | "h3";
}) {
  const demos = getDemos(locale);
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {demos.map((demo, i) => (
        <Reveal key={demo.id} delay={(i % 3) * 0.08} className={cn("h-full", demos.length % 2 === 1 && i === demos.length - 1 && "md:col-span-2 lg:col-span-1")}>
          <DemoCard
            demo={demo}
            locale={locale}
            headingLevel={headingLevel}
            labels={{ badge: t.demo.badge, view: t.cta.viewDemo, cursor: t.cta.view, kind: t.demo.kinds[demo.kind] }}
          />
        </Reveal>
      ))}
    </div>
  );
}

/** "Request a demo for my business" band — opens the brief with the demo request pre-selected. */
export function DemoRequestBand({ locale, title, text, label }: { locale: Locale; title: string; text: string; label: string }) {
  return (
    <Reveal className="mt-8 flex flex-col gap-6 rounded-[2rem] bg-mist p-6 ring-1 sm:p-7 ring-line md:mt-10 md:flex-row md:items-center md:justify-between md:p-9">
      <div>
        <p className="text-xl font-semibold tracking-[-0.025em] text-ink md:text-2xl">{title}</p>
        <p className="mt-2 max-w-xl text-muted">{text}</p>
      </div>
      <ButtonLink href={briefHref(locale, { service: "web", request: "demo" })} variant="accent" arrow className="self-start md:self-auto">
        {label}
      </ButtonLink>
    </Reveal>
  );
}

/** Home: "Demo websites" — placed between the services showcase and the process. */
export async function DemoGallery() {
  const { locale, t } = await getI18n();
  const d = t.home.demos;
  return (
    <Section id="demos" className="defer-render">
      <div className="container-x">
        <SectionHeader
          eyebrow={d.eyebrow}
          title={d.title}
          subtitle={d.subtitle}
          action={
            <ButtonLink href={href(locale, "demos")} variant="secondary" arrow>
              {t.cta.viewAll}
            </ButtonLink>
          }
        />
        <div className="mt-14 md:mt-16">
          <DemoGrid locale={locale} t={t} />
        </div>
        <DemoRequestBand locale={locale} title={d.moreTitle} text={d.moreText} label={t.cta.requestDemo} />
      </div>
    </Section>
  );
}
