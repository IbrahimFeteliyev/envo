import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { ArrowUpRight, Quote } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/sections/cta-block";
import { AccentText } from "@/components/ui/accent-text";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Icon } from "@/components/ui/icon";
import { Eyebrow } from "@/components/ui/section";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { getProject, getProjects, getServiceById, getSlugsFor } from "@/content";
import { isLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { JsonLd, projectSchema } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import type { CSSProperties } from "react";

export async function generateStaticParams() {
  const locale = await rootLocale();
  return getProjects(isLocale(locale) ? locale : "az").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(locale, slug);
  if (!project) return {};
  return buildMetadata({
    locale,
    route: "projects",
    slugs: getSlugsFor("projects", project.id),
    title: project.title,
    description: project.metaDescription,
    type: "article",
  });
}

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const project = getProject(locale, slug);
  if (!project) notFound();

  const pd = t.projectDetail;
  const service = getServiceById(locale, project.service);
  const all = getProjects(locale);
  const next = all[(all.findIndex((p) => p.id === project.id) + 1) % all.length];
  const url = href(locale, "projects", project.slug);

  const facts = [
    { label: t.common.client, value: project.client },
    { label: t.common.industry, value: project.industry },
    { label: t.common.service, value: service.shortTitle, href: href(locale, "services", service.slug) },
    { label: t.common.year, value: String(project.year) },
    { label: t.common.duration, value: project.duration },
    { label: t.common.location, value: project.location },
  ];

  return (
    <article>
      <header className="relative overflow-x-clip pb-10 pt-32 md:pt-40">
        <div className="container-x">
          <div className="fade-up" style={i(0)}>
            <Breadcrumbs
              label={t.common.breadcrumb}
              items={[
                { name: t.nav.home, href: href(locale, "home") },
                { name: t.nav.projects, href: href(locale, "projects") },
                { name: project.client, href: url },
              ]}
            />
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="fade-up flex flex-wrap items-center gap-3" style={i(0)}>
                <span className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-ink ring-1 ring-line">
                  <Icon name={service.icon} className="size-4" />
                  {service.shortTitle}
                </span>
                <span className="font-mono text-sm text-subtle">{project.year}</span>
              </div>
              <h1 className="text-h1 mt-6 text-ink">
                <span className="line-mask">
                  <span style={i(1)}>{project.title}</span>
                </span>
              </h1>
            </div>
            <p className="fade-up text-lead text-muted lg:col-span-4" style={i(2)}>
              {project.excerpt}
            </p>
          </div>
        </div>
      </header>

      <div className="fade-up px-3 md:px-5" style={i(3)}>
        <ProjectVisual project={project} scale="hero" className="aspect-[4/3] w-full rounded-[2.5rem] md:aspect-[16/8]" />
      </div>

      {/* Facts */}
      <section className="container-x mt-12 md:mt-16" aria-label={pd.overview}>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] bg-line ring-1 ring-line md:grid-cols-3 lg:grid-cols-6">
          {facts.map((f) => (
            <div key={f.label} className="bg-white p-5 md:p-6">
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="mt-1.5 font-semibold tracking-tight text-ink">
                {f.href ? (
                  <Link href={f.href} className="underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                    {f.value}
                  </Link>
                ) : (
                  f.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Story */}
      <section className="container-x grid gap-16 py-20 md:py-28 lg:grid-cols-12">
        <div className="space-y-16 lg:col-span-7">
          <Reveal>
            <Eyebrow>{pd.challenge}</Eyebrow>
            <p className="mt-5 text-[1.35rem] leading-[1.5] tracking-[-0.015em] text-ink md:text-[1.6rem]">{project.challenge}</p>
          </Reveal>
          <Reveal>
            <Eyebrow>{pd.solution}</Eyebrow>
            <p className="mt-5 text-[1.15rem] leading-[1.7] text-body">{project.solution}</p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <div className="rounded-[1.75rem] bg-mist p-7 ring-1 ring-line lg:sticky lg:top-32">
            <h2 className="eyebrow text-subtle">{pd.approach}</h2>
            <ol className="mt-6 space-y-5">
              {project.approach.map((a, n) => (
                <li key={a} className="flex gap-4">
                  <span className="font-mono text-sm text-accent">0{n + 1}</span>
                  <span className="text-body">{a}</span>
                </li>
              ))}
            </ol>
            <h2 className="eyebrow mt-10 text-subtle">{pd.stack}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full bg-white px-3 py-1.5 font-mono text-xs text-body ring-1 ring-line">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Results */}
      <section className="px-3 md:px-5" aria-labelledby="results-title">
        <div className="relative overflow-hidden rounded-[2.5rem] py-16 md:py-24" style={{ background: project.visual.surface }}>
          <div className="container-x">
            <Eyebrow>{pd.results}</Eyebrow>
            <h2 id="results-title" className="text-h2 mt-5">
              <AccentText text={pd.resultsTitle} />
            </h2>
            <Stagger className="mt-12 grid gap-10 md:grid-cols-3">
              {project.results.map((r) => (
                <StaggerItem key={r.label} className="border-t border-ink/15 pt-6">
                  <p className="text-[4rem] font-semibold leading-none tracking-[-0.06em] md:text-[5.5rem]" style={{ color: project.visual.ink }}>
                    {r.value}
                  </p>
                  <p className="mt-3 text-body">{r.label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {project.testimonial && (
        <section className="container-x py-20 md:py-28">
          <Reveal className="mx-auto max-w-4xl text-center">
            <Quote className="mx-auto size-10 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-8 text-[1.6rem] font-medium leading-[1.3] tracking-[-0.03em] text-ink md:text-[2.4rem]">
              “{project.testimonial.quote}”
            </blockquote>
            <p className="mt-8 font-semibold text-ink">{project.testimonial.author}</p>
            <p className="text-sm text-muted">{project.testimonial.role}</p>
          </Reveal>
        </section>
      )}

      {/* Next project */}
      <section className="container-x pb-20 md:pb-28" aria-label={pd.next}>
        <Link href={href(locale, "projects", next.slug)} className="group grid items-center gap-8 rounded-[2rem] bg-mist p-6 ring-1 ring-line transition hover:bg-white hover:shadow-lift md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <p className="eyebrow text-subtle">{pd.next}</p>
            <p className="mt-4 text-[2rem] font-semibold leading-tight tracking-[-0.04em] text-ink md:text-[3rem]">{next.title}</p>
            <p className="mt-3 text-muted">{next.highlight}</p>
          </div>
          <div className="flex items-center gap-6">
            <ProjectVisual project={next} className="hidden aspect-[4/3] w-64 rounded-2xl md:block" />
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-6" aria-hidden="true" />
            </span>
          </div>
        </Link>
      </section>

      <CtaBlock />
      <JsonLd data={projectSchema(project, url, locale)} />
    </article>
  );
}
