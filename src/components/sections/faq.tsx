import { Mail, MessageCircle, PenLine, Plus } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { AccentText } from "@/components/ui/accent-text";
import { Eyebrow, Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import type { Faq as FaqItem } from "@/content/types";
import { getI18n } from "@/i18n/get-dictionary";
import { briefHref } from "@/i18n/routing";
import { faqSchema, JsonLd } from "@/lib/jsonld";

const chip =
  "inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2.5 text-sm font-medium text-ink ring-1 ring-line transition hover:bg-cloud";

/** FAQ with native <details> (no JS) + FAQPage structured data. */
export async function Faq({
  items,
  title,
  eyebrow,
  subtitle,
  withSchema = true,
}: {
  items?: FaqItem[];
  title?: string;
  eyebrow?: string;
  subtitle?: string;
  withSchema?: boolean;
}) {
  const { locale, t } = await getI18n();
  const list = items ?? t.home.faq.items;

  return (
    <Section id="faq" className="defer-render">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow>{eyebrow ?? t.home.faq.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-h2 mt-5">
                <AccentText text={title ?? t.home.faq.title} />
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm text-muted">{subtitle ?? t.home.faq.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href={briefHref(locale)} className={chip}>
                  <PenLine className="size-4" aria-hidden="true" />
                  {t.home.faq.ask}
                </a>
                {siteConfig.email && (
                  <a href={`mailto:${siteConfig.email}`} className={chip}>
                    <Mail className="size-4" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                )}
                {siteConfig.whatsapp && (
                  <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className={chip}>
                    <MessageCircle className="size-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="divide-y divide-line border-y border-line">
            {list.map((item, i) => (
              <details key={item.q} className="accordion group" name="faq" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
                  <span className="text-lg font-medium tracking-[-0.02em] text-ink md:text-xl">{item.q}</span>
                  <span className="accordion-icon mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-mist text-ink ring-1 ring-line transition-colors group-open:bg-ink group-open:text-white">
                    <Plus className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      {withSchema && <JsonLd data={faqSchema(list)} />}
    </Section>
  );
}
