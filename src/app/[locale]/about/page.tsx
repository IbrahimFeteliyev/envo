import type { Metadata } from "next";
import { Compass, Gem, HeartHandshake, Mail, ScanEye } from "lucide-react";
import { CountUp } from "@/components/motion/interactive";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ClientsMarquee } from "@/components/sections/clients-marquee";
import { CtaBlock } from "@/components/sections/cta-block";
import { PageHero } from "@/components/sections/page-hero";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonAnchor } from "@/components/ui/button";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/section";
import { LinkedinIcon } from "@/components/ui/social-icons";
import { PatternField } from "@/components/visuals/pattern";
import { TeamPortrait } from "@/components/visuals/post-cover";
import { siteConfig } from "@/config/site";
import { getTeam } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { JsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "about", title: t.meta.about.title, description: t.meta.about.description });
}

const valueIcons = [ScanEye, Gem, Compass, HeartHandshake];

export default async function AboutPage() {
  const { locale, t } = await getI18n();
  const a = t.about;
  const team = getTeam(locale);

  return (
    <>
      <PageHero
        eyebrow={a.hero.eyebrow}
        title={a.hero.title}
        subtitle={a.hero.subtitle}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.about, href: href(locale, "about") },
        ]}
        aside={
          <figure className="rounded-[1.75rem] bg-white p-7 shadow-card ring-1 ring-black/[0.05]">
            <p className="flex items-baseline gap-3">
              <span className="font-serif text-[2.6rem] italic leading-none text-ink">{a.word.term}</span>
              <span className="font-mono text-sm text-subtle">{a.word.phonetic}</span>
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-accent">{a.word.type}</p>
            <figcaption className="mt-4 leading-relaxed text-body">{a.word.definition}</figcaption>
          </figure>
        }
      />

      <section className="px-3 md:px-5" aria-hidden="true">
        <Reveal className="overflow-hidden rounded-[2.5rem] bg-mist px-6 py-10 md:px-12 md:py-14">
          <PatternField cols={16} rows={5} />
        </Reveal>
      </section>

      {/* Story */}
      <Section>
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{a.story.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-h2 mt-5">
                <AccentText text={a.story.title} />
              </h2>
            </Reveal>
          </div>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            {a.story.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "text-[1.35rem] leading-[1.55] tracking-[-0.015em] text-ink" : "text-lg leading-relaxed text-body"}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Stagger className="container-x mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {t.home.stats.items.map((s) => (
            <StaggerItem key={s.label} className="border-t border-line-strong pt-6">
              <p className="text-[3rem] font-semibold leading-none tracking-[-0.05em] md:text-[4.5rem]">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-muted">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Values */}
      <Section className="bg-mist">
        <div className="container-x">
          <SectionHeader eyebrow={a.values.eyebrow} title={a.values.title} />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => {
              const ValueIcon = valueIcons[i];
              return (
                <StaggerItem key={v.title} className="group rounded-[2rem] bg-white p-7 ring-1 ring-black/[0.05] transition-shadow duration-500 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-500 group-hover:bg-accent">
                    <ValueIcon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em]">{v.title}</h3>
                  <p className="mt-3 text-muted">{v.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <div className="container-x">
          <SectionHeader eyebrow={a.timeline.eyebrow} title={a.timeline.title} />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line-strong md:left-0 md:top-[7px] md:h-px md:w-full" />
            {a.timeline.items.map((item, i) => (
              <Reveal as="li" key={item.year} delay={i * 0.07} className="relative pl-10 md:pl-0 md:pt-10">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1 size-[15px] rounded-full ring-4 ring-white md:top-0 ${i === a.timeline.items.length - 1 ? "bg-accent" : "bg-ink"}`}
                />
                <p className="font-mono text-sm text-accent">{item.year}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em]">{item.title}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* Team */}
      <Section className="pt-0!">
        <div className="container-x">
          <SectionHeader eyebrow={a.team.eyebrow} title={a.team.title} subtitle={a.team.subtitle} />
          <Stagger className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <StaggerItem key={m.id} className="group">
                <div className="overflow-hidden rounded-[2rem]">
                  <TeamPortrait name={m.name} hue={m.hue} className="aspect-[4/4.4] w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.025em]">{m.name}</h3>
                    <p className="text-sm text-accent-hover">{m.role}</p>
                  </div>
                  {m.linkedin && (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} — LinkedIn`} className="grid size-10 shrink-0 place-items-center rounded-full bg-mist ring-1 ring-line transition hover:bg-ink hover:text-white">
                      <LinkedinIcon className="size-4" />
                    </a>
                  )}
                </div>
                <p className="mt-3 text-muted">{m.bio}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-mist p-8 ring-1 ring-line md:flex-row md:items-center md:p-10">
            <div>
              <p className="text-2xl font-semibold tracking-[-0.03em]">{a.careers.title}</p>
              <p className="mt-2 max-w-xl text-muted">{a.careers.text}</p>
            </div>
            <ButtonAnchor href={`mailto:${siteConfig.careersEmail}`} arrow icon={<Mail className="size-4" aria-hidden="true" />}>
              {a.careers.cta}
            </ButtonAnchor>
          </Reveal>
        </div>
      </Section>

      <ClientsMarquee title={t.home.clients.title} className="border-t border-line" />
      <CtaBlock />

      <JsonLd
        data={{
          "@type": "AboutPage",
          name: t.meta.about.title,
          description: t.meta.about.description,
          url: absoluteUrl(href(locale, "about")),
          about: { "@id": `${siteConfig.url}/#organization` },
          employee: team.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role })),
        }}
      />
    </>
  );
}
