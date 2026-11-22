import { ArrowDown, Check } from "lucide-react";
import { StackCards } from "@/components/motion/scroll-effects";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { ServiceVisual } from "@/components/visuals/service-visual";
import { getServices } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { cn, pad } from "@/lib/utils";

const toneChip: Record<string, string> = {
  sky: "bg-sky text-sky-ink",
  peach: "bg-peach text-peach-ink",
  lilac: "bg-lilac text-lilac-ink",
  mint: "bg-mint text-mint-ink",
};

export async function ServicesShowcase() {
  const { locale, t } = await getI18n();
  const services = getServices(locale);

  const cards = services.map((s, i) => (
    <article
      key={s.id}
      className="grid overflow-hidden rounded-[2.25rem] bg-white shadow-card ring-1 ring-black/[0.06] lg:h-[min(40rem,78svh)] lg:grid-cols-2"
    >
      <div className="flex flex-col p-7 md:p-10 lg:p-12">
        <div className="flex items-center justify-between">
          <span className={cn("grid size-12 place-items-center rounded-2xl", toneChip[s.tone])}>
            <Icon name={s.icon} className="size-6" />
          </span>
          <span className="font-mono text-sm text-subtle">
            {pad(i + 1)} / {pad(services.length)}
          </span>
        </div>
        <h3 className="mt-8 text-[2.1rem] font-semibold leading-[1.02] tracking-[-0.045em] text-ink md:text-[2.75rem]">
          {s.shortTitle}
        </h3>
        <p className="mt-4 max-w-md text-lead text-muted">{s.tagline}</p>
        <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {s.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5 text-[0.95rem] text-body">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-white">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-auto">
          <ButtonLink href={href(locale, "services", s.slug)} arrow>
            {t.cta.learnMore}
          </ButtonLink>
          {s.id === "web" && (
            <a href="#demos" className="group inline-flex items-center gap-2 text-sm font-medium text-ink">
              <span className="grid size-6 place-items-center rounded-full bg-mist ring-1 ring-line">
                <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </span>
              {t.cta.viewDemos}
            </a>
          )}
        </div>
      </div>
      <ServiceVisual id={s.id} tone={s.tone} className="group min-h-[18rem] lg:min-h-0" />
    </article>
  ));

  return (
    <Section id="services" className="defer-render pb-0!">
      <div className="container-x">
        <SectionHeader
          eyebrow={t.home.services.eyebrow}
          title={t.home.services.title}
          subtitle={t.home.services.subtitle}
          action={
            <ButtonLink href={href(locale, "services")} variant="secondary" arrow>
              {t.cta.allServices}
            </ButtonLink>
          }
        />
        <div className="mt-14 lg:mt-4">
          <StackCards items={cards} />
        </div>
      </div>
    </Section>
  );
}
