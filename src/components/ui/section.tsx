import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { AccentText } from "./accent-text";

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2.5",
        tone === "dark" ? "text-muted" : "text-white/60",
        className,
      )}
    >
      <span className="relative flex size-2 items-center justify-center" aria-hidden="true">
        <span className="size-2 rotate-45 rounded-[2px] bg-accent" />
      </span>
      {children}
    </span>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  align = "left",
  tone = "dark",
  as: Heading = "h2",
  className,
  titleClassName,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-8",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", centered && "mx-auto")}>
        {eyebrow && (
          <Reveal>
            <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <Reveal delay={0.05}>
          <Heading
            className={cn(
              Heading === "h1" ? "text-h1" : "text-h2",
              "mt-5",
              tone === "light" ? "text-white" : "text-ink",
              titleClassName,
            )}
          >
            <AccentText text={title} />
          </Heading>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p
              className={cn(
                "text-lead mt-5 max-w-2xl",
                tone === "light" ? "text-white/65" : "text-muted",
                centered && "mx-auto",
              )}
            >
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal delay={0.15} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  ...props
}: { children: ReactNode; className?: string; id?: string } & React.ComponentProps<"section">) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28 lg:py-32", className)} {...props}>
      {children}
    </section>
  );
}
