import type { CSSProperties, ReactNode } from "react";
import { AccentText } from "@/components/ui/accent-text";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Eyebrow } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Shared hero for inner pages. Animations are CSS-only so the H1 paints immediately. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
  crumbLabel,
  aside,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  crumbLabel: string;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-x-clip pb-12 pt-32 md:pb-16 md:pt-40", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-x-0 top-0 h-[560px] opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,#000_20%,transparent_75%)]" />
        <div className="absolute -left-40 -top-40 h-[30rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.1),transparent)]" />
      </div>
      <div className="container-x">
        <div className="fade-up" style={i(0)}>
          <Breadcrumbs items={crumbs} label={crumbLabel} />
        </div>
        <div className={cn("mt-10 grid gap-10", aside && "lg:grid-cols-12 lg:items-end")}>
          <div className={cn(aside && "lg:col-span-8")}>
            <div className="fade-up" style={i(0)}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1 className="text-h1 mt-6 max-w-5xl text-ink">
              <span className="line-mask">
                <span style={i(1)}>
                  <AccentText text={title} accentClassName="text-accent" />
                </span>
              </span>
            </h1>
            {subtitle && (
              <p className="fade-up text-lead mt-6 max-w-2xl text-muted" style={i(2)}>
                {subtitle}
              </p>
            )}
          </div>
          {aside && (
            <div className="fade-up lg:col-span-4" style={i(3)}>
              {aside}
            </div>
          )}
        </div>
        {children && (
          <div className="fade-up mt-12" style={i(3)}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
