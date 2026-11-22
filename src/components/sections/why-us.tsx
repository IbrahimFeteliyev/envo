import { Activity, ArrowRight, Check, Handshake, Layers3, ShieldCheck, Target } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { getServices } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

const toneChip: Record<string, string> = {
  sky: "bg-sky text-sky-ink",
  peach: "bg-peach text-peach-ink",
  lilac: "bg-lilac text-lilac-ink",
  mint: "bg-mint text-mint-ink",
};

/** Bento grid explaining how Envo works — approach only, no unconfirmed figures. */
export async function WhyUs() {
  const { locale, t } = await getI18n();
  const w = t.home.why;
  const services = getServices(locale);
  const [focus, transparent, oneTeam, standards, support] = w.items;

  const tile = "relative overflow-hidden rounded-[2rem] p-7 md:p-8";

  return (
    <Section id="why" className="defer-render bg-mist">
      <div className="container-x">
        <SectionHeader eyebrow={w.eyebrow} title={w.title} subtitle={w.subtitle} />

        <div className="mt-14 grid gap-6 md:mt-16 lg:grid-cols-12">
          <Reveal className={cn(tile, "bg-ink text-white lg:col-span-5 lg:row-span-2")}>
            <div className="relative flex h-full flex-col">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10">
                <Target className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{focus.title}</h3>
              <p className="mt-3 max-w-sm text-white/60">{focus.text}</p>
              <SalesBoard board={w.board} />
              <div className="mt-10 lg:mt-auto lg:pt-10">
                <p className="eyebrow text-white/50">{w.goalsLabel}</p>
                <ul className="mt-4 space-y-2.5">
                  {w.goals.map((goal) => (
                    <li key={goal} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] px-4 py-3.5 text-lg font-medium ring-1 ring-white/10">
                      <span className="grid size-6 place-items-center rounded-full bg-accent-strong">
                        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-4")}>
            <span className="grid size-12 place-items-center rounded-2xl bg-sky text-sky-ink">
              <Activity className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] md:text-2xl">{transparent.title}</h3>
            <p className="mt-2 text-muted">{transparent.text}</p>
            <ol className="mt-7 flex flex-wrap items-center gap-2" aria-label={transparent.title}>
              {w.flow.map((stage, i) => (
                <li key={stage} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider ring-1",
                      i === 0 ? "bg-accent-soft text-accent-hover ring-accent-muted" : "bg-mist text-body ring-line",
                    )}
                  >
                    {stage}
                  </span>
                  {i < w.flow.length - 1 && <ArrowRight className="size-3.5 text-subtle" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-3")}>
            <span className="grid size-12 place-items-center rounded-2xl bg-lilac text-lilac-ink">
              <Layers3 className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">{oneTeam.title}</h3>
            <p className="mt-2 text-muted">{oneTeam.text}</p>
            <ul className="mt-6 flex gap-2">
              {services.map((s) => (
                <li key={s.id} title={s.shortTitle} className={cn("grid size-11 place-items-center rounded-xl", toneChip[s.tone])}>
                  <Icon name={s.icon} className="size-5" />
                  <span className="sr-only">{s.shortTitle}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.05} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-3")}>
            <span className="grid size-12 place-items-center rounded-2xl bg-mint text-mint-ink">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">{standards.title}</h3>
            <p className="mt-2 text-muted">{standards.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["WCAG 2.2", "OWASP", "Core Web Vitals"].map((b) => (
                <span key={b} className="rounded-full bg-mist px-3 py-1 font-mono text-[11px] text-body ring-1 ring-line">
                  {b}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-4")}>
            <span className="grid size-12 place-items-center rounded-2xl bg-peach text-peach-ink">
              <Handshake className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">{support.title}</h3>
            <p className="mt-2 text-muted">{support.text}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/**
 * Compact sales-board preview for the "focus on business goals" tile: inquiries
 * from the website and app move to an offer and a sale. Placeholder bars only —
 * an illustration of the flow, not real data.
 */
function SalesBoard({ board }: { board: { title: string; period: string; columns: string[]; sources: string[] } }) {
  const cards = [3, 2, 1];
  return (
    <div aria-hidden="true" className="mt-8 rounded-[1.4rem] bg-white/[0.05] p-4 ring-1 ring-white/10">
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="size-2 rotate-45 rounded-[2px] bg-accent" />
          {board.title}
        </span>
        <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/55">{board.period}</span>
      </div>
      <div className="mt-3.5 grid grid-cols-3 gap-2">
        {board.columns.map((column, c) => (
          <div key={column} className="min-w-0 rounded-xl bg-white/[0.04] p-2">
            <p className="flex items-center justify-between gap-1 px-0.5 text-[11px] font-medium text-white/60">
              <span className="truncate">{column}</span>
              <span className="font-mono text-white/35">{cards[c]}</span>
            </p>
            <div className="mt-2 space-y-1.5">
              {Array.from({ length: cards[c] }).map((_, i) => {
                const won = c === board.columns.length - 1;
                return (
                  <div
                    key={i}
                    className={cn("space-y-1.5 rounded-lg p-2", won ? "bg-accent-strong/90 ring-1 ring-white/15" : "bg-white/[0.07]")}
                  >
                    <span className={cn("block h-1.5 rounded-full", won ? "w-4/5 bg-white/70" : "w-[78%] bg-white/30")} />
                    <span className="flex items-center justify-between gap-1">
                      <span className={cn("block h-1.5 w-1/2 rounded-full", won ? "bg-white/40" : "bg-white/15")} />
                      {won ? (
                        <Check className="size-3 shrink-0" strokeWidth={3} />
                      ) : (
                        <span className="truncate text-[9px] leading-none text-white/45">{board.sources[(c + i) % board.sources.length]}</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
