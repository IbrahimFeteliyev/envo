import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { getServiceById } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { briefHref, href } from "@/i18n/routing";
import { ProcessTimeline } from "./process-timeline";

/**
 * "How do we work?" — compact four-step flow built around the initial demo.
 * The active step advances 1 → 4 on its own while the section is visible.
 */
export async function HowWeWork() {
  const { locale, t } = await getI18n();
  const p = t.home.process;
  const web = getServiceById(locale, "web");

  return (
    <section id="process" className="defer-render border-y border-line py-16 md:py-20" aria-labelledby="process-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow>{p.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="process-title" className="mt-4 text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink md:text-[2.6rem]">
                <AccentText text={p.title} accentClassName="text-accent" />
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3 text-muted">{p.subtitle}</p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={briefHref(locale, { service: "web", request: "demo" })} variant="accent" size="sm" arrow>
              {t.cta.requestDemo}
            </ButtonLink>
            <Link href={href(locale, "services", web.slug)} className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink">
              {p.serviceLink}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 md:mt-14">
          <ProcessTimeline steps={p.steps} />
        </Reveal>
      </div>
    </section>
  );
}
