import type { Metadata } from "next";
import { ProjectCard } from "@/components/cards/project-card";
import { FilterGrid } from "@/components/motion/filter-grid";
import { ClientsMarquee } from "@/components/sections/clients-marquee";
import { CtaBlock } from "@/components/sections/cta-block";
import { PageHero } from "@/components/sections/page-hero";
import { Testimonials } from "@/components/sections/testimonials";
import { getProjects, getServiceById, getServices } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { itemListSchema, JsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "projects", title: t.meta.projects.title, description: t.meta.projects.description });
}

export default async function ProjectsPage() {
  const { locale, t } = await getI18n();
  const projects = getProjects(locale);
  const services = getServices(locale);

  return (
    <>
      <PageHero
        eyebrow={t.projectsPage.eyebrow}
        title={t.projectsPage.title}
        subtitle={t.projectsPage.subtitle}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.projects, href: href(locale, "projects") },
        ]}
      />

      <section className="pb-16 md:pb-24" aria-label={t.nav.projects}>
        <div className="container-x">
          <FilterGrid
            label={t.projectsPage.filterLabel}
            allLabel={t.common.all}
            filters={services.map((s) => ({
              value: s.id,
              label: s.shortTitle,
              count: projects.filter((p) => p.service === s.id).length,
            }))}
            className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2"
            items={projects.map((project, i) => ({
              id: project.id,
              group: project.service,
              node: (
                <ProjectCard
                  project={project}
                  service={getServiceById(locale, project.service)}
                  locale={locale}
                  viewLabel={t.cta.view}
                  aspect={i % 3 === 0 ? "aspect-[4/3.3]" : "aspect-[4/3]"}
                  headingLevel="h2"
                />
              ),
            }))}
          />
        </div>
      </section>

      <ClientsMarquee title={t.home.clients.title} className="border-y border-line" />
      <Testimonials />
      <CtaBlock />

      <JsonLd
        data={itemListSchema(
          t.nav.projects,
          projects.map((p) => ({ name: p.title, href: href(locale, "projects", p.slug) })),
        )}
      />
    </>
  );
}
