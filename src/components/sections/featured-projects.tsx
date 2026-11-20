import { ProjectCard } from "@/components/cards/project-card";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { getProjects, getServiceById } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export async function FeaturedProjects() {
  const { locale, t } = await getI18n();
  const projects = getProjects(locale, { featured: true });

  return (
    <Section id="work" className="defer-render">
      <div className="container-x">
        <SectionHeader
          eyebrow={t.home.projects.eyebrow}
          title={t.home.projects.title}
          subtitle={t.home.projects.subtitle}
          action={
            <ButtonLink href={href(locale, "projects")} variant="secondary" arrow>
              {t.cta.allProjects}
            </ButtonLink>
          }
        />
        {/* Pinterest-style staggered columns */}
        <div className="mt-14 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.08} className={cn(i % 2 === 1 && "md:translate-y-24")}>
              <ProjectCard
                project={project}
                service={getServiceById(locale, project.service)}
                locale={locale}
                viewLabel={t.cta.view}
                aspect={i % 3 === 0 ? "aspect-[4/3.4]" : "aspect-[4/3]"}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
