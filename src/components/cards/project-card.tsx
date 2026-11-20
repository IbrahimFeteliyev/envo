import Link from "next/link";
import { CursorFollow } from "@/components/motion/cursor-follow";
import { Icon } from "@/components/ui/icon";
import { ProjectVisual } from "@/components/visuals/project-visual";
import type { Project, Service } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  service,
  locale,
  viewLabel,
  className,
  aspect = "aspect-[4/3]",
  headingLevel: Heading = "h3",
}: {
  project: Project;
  service: Service;
  locale: Locale;
  viewLabel: string;
  className?: string;
  aspect?: string;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className={cn("group", className)}>
      <Link href={href(locale, "projects", project.slug)} className="block rounded-[1.75rem] outline-offset-4">
        <CursorFollow label={viewLabel}>
          <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-black/[0.05] transition-shadow duration-500 group-hover:shadow-lift">
            <ProjectVisual project={project} className={cn("w-full", aspect)} />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2 pr-3 text-xs font-medium text-ink shadow-soft">
              <Icon name={service.icon} className="size-3.5" />
              {service.shortTitle}
            </span>
          </div>
        </CursorFollow>
        <div className="mt-5 flex items-start justify-between gap-6 px-1">
          <div className="min-w-0">
            <p className="text-sm text-muted">
              {project.client} · {project.industry}
            </p>
            <Heading className="mt-1.5 text-[1.3rem] font-semibold leading-snug tracking-[-0.025em] text-ink">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">
                {project.title}
              </span>
            </Heading>
          </div>
          <span className="mt-0.5 shrink-0 rounded-full bg-mist px-3 py-1 font-mono text-xs text-muted">{project.year}</span>
        </div>
        <p className="mt-3 inline-flex items-center gap-2 px-1 text-sm font-medium text-ink">
          <span className="size-1.5 rotate-45 rounded-[1px] bg-accent" aria-hidden="true" />
          {project.highlight}
        </p>
      </Link>
    </article>
  );
}
