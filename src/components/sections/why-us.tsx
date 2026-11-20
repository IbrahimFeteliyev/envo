import { Activity, Gauge, Handshake, Layers3, ShieldCheck, Target } from "lucide-react";
import { CountUp } from "@/components/motion/interactive";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { TeamPortrait } from "@/components/visuals/post-cover";
import { Orb } from "@/components/visuals/shapes";
import { getTeam } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

/** Stats band + bento grid explaining why clients choose the studio. */
export async function WhyUs() {
  const { locale, t } = await getI18n();
  const w = t.home.why;
  const team = getTeam(locale).slice(0, 5);
  const [focus, transparent, oneTeam, standards, support] = w.items;

  const tile = "relative overflow-hidden rounded-[2rem] p-7 md:p-8";

  return (
    <Section id="why" className="defer-render bg-mist">
      <div className="container-x">
        <SectionHeader eyebrow={w.eyebrow} title={w.title} subtitle={w.subtitle} />

        {/* Stats */}
        <Stagger className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-line-strong/70 ring-1 ring-line-strong/70 md:mt-16 lg:grid-cols-4">
          {t.home.stats.items.map((stat) => (
            <StaggerItem key={stat.label} className="bg-white p-6 md:p-8">
              <p className="text-[2.75rem] font-semibold leading-none tracking-[-0.05em] text-ink md:text-[4rem]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm text-muted md:text-base">{stat.label}</p>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Bento */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <Reveal className={cn(tile, "bg-ink text-white lg:col-span-5 lg:row-span-2")}>
            <Orb className="absolute -right-16 -top-16 size-64 opacity-90" />
            <div className="relative flex h-full flex-col">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10">
                <Target className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{focus.title}</h3>
              <p className="mt-3 max-w-sm text-white/60">{focus.text}</p>
              <div className="mt-12 lg:mt-auto">
                <p className="text-[5.5rem] font-semibold leading-none tracking-[-0.06em] md:text-[7rem]">
                  <CountUp to={80} suffix="%" />
                </p>
                <p className="mt-2 text-white/60">{w.metricLabel}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-4")}>
            <span className="grid size-12 place-items-center rounded-2xl bg-sky text-sky-ink">
              <Activity className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] md:text-2xl">{transparent.title}</h3>
            <p className="mt-2 text-muted">{transparent.text}</p>
            <div className="mt-7 flex items-end gap-1.5" aria-hidden="true">
              {[40, 55, 48, 70, 62, 85, 78, 100].map((h, i) => (
                <span key={i} className="flex flex-1 flex-col items-center gap-2">
                  <span
                    className={cn("w-full rounded-md", i === 7 ? "bg-accent" : "bg-sky-ink/20")}
                    style={{ height: `${h * 0.6}px` }}
                  />
                </span>
              ))}
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-subtle">{w.demoLabel} · 2w</p>
          </Reveal>

          <Reveal delay={0.1} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-3")}>
            <span className="grid size-12 place-items-center rounded-2xl bg-lilac text-lilac-ink">
              <Layers3 className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">{oneTeam.title}</h3>
            <p className="mt-2 text-muted">{oneTeam.text}</p>
            <div className="mt-6 flex -space-x-3">
              {team.map((m) => (
                <TeamPortrait key={m.id} name={m.name} hue={m.hue} initials={false} className="size-11 rounded-full ring-[3px] ring-white" />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-3")}>
            <span className="grid size-12 place-items-center rounded-2xl bg-mint text-mint-ink">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">{standards.title}</h3>
            <p className="mt-2 text-muted">{standards.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["WCAG 2.2", "OWASP", "Core Web Vitals", "ISO 27001-ready"].map((b) => (
                <span key={b} className="rounded-full bg-mist px-3 py-1 font-mono text-[11px] text-body ring-1 ring-line">
                  {b}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className={cn(tile, "bg-white ring-1 ring-black/[0.05] lg:col-span-4")}>
            <div className="flex items-start justify-between gap-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-peach text-peach-ink">
                <Handshake className="size-6" aria-hidden="true" />
              </span>
              <div className="text-right">
                <p className="flex items-center justify-end gap-2 text-3xl font-semibold tracking-[-0.04em]">
                  <Gauge className="size-6 text-mint-ink" aria-hidden="true" />
                  99.9%
                </p>
                <p className="text-sm text-muted">{w.uptimeLabel}</p>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">{support.title}</h3>
            <p className="mt-2 text-muted">{support.text}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
