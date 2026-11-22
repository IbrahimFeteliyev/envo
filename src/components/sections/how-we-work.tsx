import { Reveal } from "@/components/motion/reveal";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { getServiceById } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { briefHref, href } from "@/i18n/routing";
import { cn, pad } from "@/lib/utils";

/**
 * "How do we work?" — the four-step website flow built around the initial demo.
 * Sequential row on desktop, vertical timeline on mobile. Linked to the website
 * service, whose own process uses the same four steps.
 */
export async function HowWeWork() {
  const { locale, t } = await getI18n();
  const p = t.home.process;
  const web = getServiceById(locale, "web");

  return (
    <section id="process" className="defer-render px-3 py-6 md:px-5" aria-labelledby="process-title">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink py-20 text-white md:py-28">
        <div aria-hidden="true" className="absolute -left-40 top-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.26),transparent)]" />
        <div aria-hidden="true" className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(109_74_255/0.22),transparent)]" />

        <div className="container-x relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Reveal>
                <Eyebrow tone="light">{p.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 id="process-title" className="text-h2 mt-5">
                  <AccentText text={p.title} accentClassName="text-accent" />
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lead mt-5 max-w-xl text-white/65">{p.subtitle}</p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={briefHref(locale, { service: "web", request: "demo" })} variant="accent" arrow>
                {t.cta.requestDemo}
              </ButtonLink>
              <ButtonLink href={href(locale, "services", web.slug)} variant="outline-light">
                {p.serviceLink}
              </ButtonLink>
            </Reveal>
          </div>

          <ol className="relative mt-16 grid lg:mt-20 lg:grid-cols-4 lg:gap-6">
            {/* Connector: vertical on mobile, horizontal on desktop. */}
            <span aria-hidden="true" className="absolute bottom-8 left-[1.4rem] top-8 w-px bg-white/15 lg:hidden" />
            <span aria-hidden="true" className="absolute inset-x-0 top-[1.4rem] hidden h-px bg-gradient-to-r from-white/25 via-white/15 to-white/0 lg:block" />
            {p.steps.map((step, i) => {
              const highlight = i === 1;
              return (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={i * 0.08}
                  className="relative grid grid-cols-[2.8rem_1fr] gap-5 pb-10 last:pb-0 md:gap-7 lg:block lg:pb-0"
                >
                  <span
                    className={cn(
                      "relative z-10 grid size-[2.8rem] place-items-center rounded-full font-mono text-sm ring-1",
                      highlight ? "bg-accent-strong text-white ring-accent" : "bg-ink text-white/85 ring-white/20",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <div
                    className={cn(
                      "pt-1.5 lg:mt-7 lg:h-[calc(100%-4.55rem)] lg:rounded-[1.75rem] lg:p-7 lg:ring-1",
                      highlight ? "lg:bg-white/[0.07] lg:ring-white/15" : "lg:bg-white/[0.03] lg:ring-white/10",
                    )}
                  >
                    <h3 className="text-2xl font-semibold tracking-[-0.03em]">{step.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-white/70">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
