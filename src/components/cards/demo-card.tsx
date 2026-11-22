import { ArrowUpRight, Check, Lock } from "lucide-react";
import Link from "next/link";
import { DemoHero, DemoHighlights, DemoNav, DemoOffers, DemoRoot, brandIcons } from "@/components/demo/demo-site";
import { ScaledCanvas } from "@/components/demo/scaled-canvas";
import { CursorFollow } from "@/components/motion/cursor-follow";
import type { Demo } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Canvas size of the preview (desktop page), in CSS px. The frame is 16:10 → 800px tall. */
const CANVAS = 1280;

/**
 * Demo website card: a live, scaled preview of the actual sample page (it
 * "scrolls" on hover), the industry, what such a site can show and a link to
 * the full demo. Always labelled "Demo".
 */
export function DemoCard({
  demo,
  locale,
  labels,
  headingLevel: Heading = "h3",
  className,
}: {
  demo: Demo;
  locale: Locale;
  labels: { badge: string; view: string; cursor: string };
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const Icon = brandIcons[demo.icon];
  return (
    <article className={cn("group h-full", className)}>
      <Link
        href={href(locale, "demos", demo.slug)}
        aria-label={`${demo.industry} — ${labels.view}`}
        className="flex h-full flex-col rounded-[2rem] bg-white p-2.5 ring-1 ring-black/[0.06] outline-offset-4 transition-shadow duration-500 hover:shadow-lift"
      >
        <CursorFollow label={labels.cursor}>
          <div className="overflow-hidden rounded-[1.5rem] bg-mist ring-1 ring-black/[0.05]" aria-hidden="true">
            <div className="flex h-9 items-center gap-1.5 border-b border-black/[0.06] bg-[#fafafa] px-4">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="mx-auto flex h-5 items-center gap-1.5 rounded-md bg-black/[0.045] px-3 font-mono text-[10px] text-muted">
                <Lock className="size-2.5" strokeWidth={2.4} />
                demo / {demo.slug}
              </span>
              <span className="w-8" />
            </div>
            <ScaledCanvas width={CANVAS} className="aspect-[16/10] [--canvas-scale:0.24] lg:[--canvas-scale:0.46]">
              <DemoRoot
                demo={demo}
                className="transition-transform duration-[2600ms] ease-[cubic-bezier(0.45,0,0.2,1)] group-hover:-translate-y-[calc(100%_-_800px)]"
              >
                <DemoNav demo={demo} badge={labels.badge} preview />
                <DemoHero demo={demo} preview />
                <DemoHighlights demo={demo} preview />
                <DemoOffers demo={demo} preview />
              </DemoRoot>
            </ScaledCanvas>
          </div>
          <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white shadow-soft">
            <span className="size-1.5 rotate-45 rounded-[1px] bg-accent" />
            {labels.badge}
          </span>
        </CursorFollow>

        <div className="flex flex-1 flex-col px-3 pb-3 pt-6 md:px-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: demo.palette.brand }}>
              <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <Heading className="text-[1.4rem] font-semibold leading-tight tracking-[-0.03em] text-ink">{demo.industry}</Heading>
          </div>
          <p className="mt-3 text-muted">{demo.cardText}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {demo.features.map((f) => (
              <li key={f} className="flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-sm text-body">
                <Check className="size-3.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          <span className="mt-7 inline-flex items-center gap-2.5 font-medium text-ink md:mt-auto md:pt-7">
            {labels.view}
            <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
