import { ArrowUpRight, Check, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { demoIcons } from "@/components/demo/demo-icons";
import { CursorFollow } from "@/components/motion/cursor-follow";
import type { Demo } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Preview screenshots are 1280px wide; the card frame shows a 16:10 window (800px) of them. */
const SHOT_WIDTH = 1280;
const FRAME_HEIGHT = 800;

/** Screenshot of the demo (desktop width) for the card preview, per locale. */
export function demoPreviewSrc(demo: Demo, locale: Locale) {
  return `/demos/previews/${demo.id}-${locale}.jpg`;
}

/**
 * Demo card: a screenshot of the actual demo page (it "scrolls" on hover), the
 * demo name, what it shows and a link to the full demo. Always labelled "Demo".
 */
export function DemoCard({
  demo,
  locale,
  labels,
  headingLevel: Heading = "h3",
  priority = false,
  className,
}: {
  demo: Demo;
  locale: Locale;
  labels: { badge: string; view: string; cursor: string; kind: string };
  headingLevel?: "h2" | "h3";
  priority?: boolean;
  className?: string;
}) {
  const Icon = demoIcons[demo.id];
  // How far the screenshot moves on hover, as a share of its own height.
  const scroll = Math.max(0, 1 - FRAME_HEIGHT / demo.previewHeight) * 100;
  return (
    <article className={cn("group h-full", className)}>
      <Link
        href={href(locale, "demos", demo.slug)}
        aria-label={`${demo.name} — ${labels.view}`}
        className="flex h-full flex-col rounded-[2rem] bg-white p-2.5 ring-1 ring-black/[0.06] outline-offset-4 transition-shadow duration-500 hover:shadow-lift"
      >
        <CursorFollow label={labels.cursor}>
          <div className="overflow-hidden rounded-[1.5rem] bg-mist ring-1 ring-black/[0.05]" aria-hidden="true">
            <div className="flex h-9 items-center gap-1.5 border-b border-black/[0.06] bg-[#fafafa] px-4">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="mx-auto flex h-5 min-w-0 items-center gap-1.5 truncate rounded-md bg-black/[0.045] px-3 font-mono text-[10px] text-muted">
                <Lock className="size-2.5 shrink-0" strokeWidth={2.4} />
                demo / {demo.slug}
              </span>
              <span className="w-8" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={demoPreviewSrc(demo, locale)}
                alt=""
                width={SHOT_WIDTH}
                height={demo.previewHeight}
                sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 94vw"
                quality={75}
                priority={priority}
                style={{ "--shot-scroll": `-${scroll.toFixed(3)}%` } as CSSProperties}
                className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-[2600ms] ease-[cubic-bezier(0.45,0,0.2,1)] group-hover:translate-y-(--shot-scroll) motion-reduce:transition-none"
              />
            </div>
          </div>
          <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white shadow-soft">
            <span className="size-1.5 rotate-45 rounded-[1px] bg-accent" />
            {labels.badge}
          </span>
        </CursorFollow>

        <div className="flex flex-1 flex-col px-3 pb-3 pt-6 md:px-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: demo.color }}>
              <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">{labels.kind}</p>
              <Heading className="text-[1.3rem] font-semibold leading-tight tracking-[-0.03em] text-ink">{demo.name}</Heading>
            </div>
          </div>
          <p className="mt-4 text-muted">{demo.cardText}</p>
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
