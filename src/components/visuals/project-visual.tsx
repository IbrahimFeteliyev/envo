import { TrendingUp } from "lucide-react";
import type { Project, ServiceMeta } from "@/content/types";
import { cn } from "@/lib/utils";
import {
  BrowserFrame,
  ChatScreen,
  DashboardScreen,
  EstateScreen,
  FitnessScreen,
  HealthScreen,
  KanbanScreen,
  Panel,
  PhoneFrame,
  ShopScreen,
  type Palette,
} from "./mockups";
import { GlassCube, Orb, Ring } from "./shapes";

/**
 * Case-study artwork composed from coded mockups in the client's brand colours.
 * The composition is designed on an 80em-wide canvas and scales with the
 * container (container-query units), so it stays crisp at any size.
 * Swap for real screenshots later via `next/image` without touching layouts.
 */

function Chip({ value, label, palette }: { value: string; label: string; palette: Palette }) {
  return (
    <Panel className="flex items-center gap-[0.8em] py-[0.8em] pl-[0.8em] pr-[1.4em]">
      <span className="grid size-[2.6em] place-items-center rounded-full text-white" style={{ background: palette.brand }}>
        <TrendingUp className="size-[1.2em]" />
      </span>
      <span>
        <span className="block text-[1.4em] font-semibold leading-none tracking-[-0.03em]" style={{ color: palette.ink }}>
          {value}
        </span>
        <span className="mt-[0.2em] block max-w-[12em] truncate text-[0.75em] text-muted">{label}</span>
      </span>
    </Panel>
  );
}

function Composition({ project }: { project: Project }) {
  const p = project.visual;
  const result = project.results[0];
  switch (p.kind) {
    case "web-shop":
      return (
        <>
          <div className="absolute left-[9em] top-[8em] w-[62em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
            <BrowserFrame url="kehreba.az">
              <ShopScreen palette={p} />
            </BrowserFrame>
          </div>
          <div className="absolute right-[3em] top-[4em]">
            <Chip value={result.value} label={result.label} palette={p} />
          </div>
          <Orb className="absolute bottom-[6em] left-[3em] size-[7em]" color={p.brand} highlight="#ffe8c2" />
        </>
      );
    case "web-estate":
      return (
        <>
          <div className="absolute left-[8em] top-[9em] w-[64em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
            <BrowserFrame url="sahilresidence.az">
              <EstateScreen palette={p} />
            </BrowserFrame>
          </div>
          <div className="absolute left-[4em] top-[4em]">
            <Chip value={result.value} label={result.label} palette={p} />
          </div>
          <Ring className="absolute -right-[2em] bottom-[3em] size-[14em]" color={p.brand} />
        </>
      );
    case "dashboard":
      return (
        <>
          <div className="absolute left-[5em] top-[8em] h-[40em] w-[64em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
            <BrowserFrame url="erp.xezerlogistics.az" className="h-full">
              <KanbanScreen palette={p} />
            </BrowserFrame>
          </div>
          <Panel className="absolute bottom-[4em] right-[3em] w-[25em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1.6em]">
            <DashboardScreen palette={p} compact />
          </Panel>
        </>
      );
    case "mobile-health":
      return (
        <>
          <div className="absolute left-[17em] top-[9em] h-[46em] w-[22em] -rotate-[5deg] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-rotate-[7deg]">
            <PhoneFrame className="h-full">
              <HealthScreen palette={p} />
            </PhoneFrame>
          </div>
          <div className="absolute left-[41em] top-[5em] h-[46em] w-[22em] rotate-[5deg] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[7deg]">
            <PhoneFrame className="h-full">
              <div className="h-[calc(100%-2.7em)] text-[1.15em]">
                <ChatScreen palette={p} title="Mərcan Care" status="Dr. Ahmadova" user="Can I see my blood test results?" bot="Your results are ready ✅ All values are within the normal range." />
              </div>
            </PhoneFrame>
          </div>
          <Orb className="absolute bottom-[8em] right-[6em] size-[6em]" color={p.brand} highlight="#ffd6de" />
        </>
      );
    case "mobile-fitness":
      return (
        <>
          <div className="absolute left-[29em] top-[6em] h-[50em] w-[24em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
            <PhoneFrame className="h-full" dark>
              <FitnessScreen palette={p} />
            </PhoneFrame>
          </div>
          <div className="absolute left-[5em] top-[14em]">
            <Chip value={result.value} label={result.label} palette={{ ...p, brand: "#0f1404" }} />
          </div>
          <GlassCube size={8} className="absolute bottom-[8em] right-[7em]" tint={p.brand} />
        </>
      );
    case "ai-chat":
      return (
        <>
          <Ring className="absolute left-[8em] top-[6em] size-[20em] opacity-90" color={p.brand} thickness="18%" />
          <Panel className="absolute left-[20em] top-[8em] h-[33em] w-[42em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
            <div className="h-full text-[1.4em]">
              <ChatScreen palette={p} />
            </div>
          </Panel>
          <div className="absolute bottom-[7em] left-[6em]">
            <Chip value={result.value} label={result.label} palette={p} />
          </div>
          <Orb className="absolute right-[6em] top-[5em] size-[7em]" color={p.brand} highlight="#dcd6ff" />
        </>
      );
  }
}

export function ProjectVisual({
  project,
  className,
  scale = "card",
}: {
  project: Project;
  className?: string;
  scale?: "card" | "hero";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("@container relative isolate overflow-hidden", className)}
      style={{ background: project.visual.surface }}
    >
      <div className="bg-dots absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
      <div
        className="absolute -right-[20%] -top-[35%] size-[85%] rounded-full opacity-45"
        style={{ background: `radial-gradient(closest-side, ${project.visual.brand}, transparent)` }}
      />
      <div className={cn("absolute inset-0", scale === "card" ? "text-[1.25cqw]" : "text-[0.95cqw]")}>
        <div className="absolute left-1/2 top-0 h-full w-[80em] -translate-x-1/2 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]">
          <Composition project={project} />
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Service visuals ───────────────────────── */

export const tonePalettes: Record<ServiceMeta["tone"], Palette> = {
  sky: { brand: "#3355e0", surface: "#ebf0ff", ink: "#0f1b4d" },
  peach: { brand: "#e1561c", surface: "#fff0e7", ink: "#3d1606" },
  lilac: { brand: "#6d4aff", surface: "#f1edff", ink: "#1d1147" },
  mint: { brand: "#0f8a58", surface: "#e7f6ee", ink: "#06301f" },
};

export function ServiceVisual({ id, tone, className, wide }: { id: string; tone: ServiceMeta["tone"]; className?: string; wide?: boolean }) {
  const p = tonePalettes[tone];
  return (
    <div aria-hidden="true" className={cn("@container relative isolate overflow-hidden", className)} style={{ background: p.surface }}>
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
      <div className={cn("absolute inset-0", wide ? "text-[1.25cqw] md:text-[0.62cqw]" : "text-[1.25cqw]")}>
        <div className="absolute left-1/2 top-0 h-full w-[80em] -translate-x-1/2">
          {id === "web" && (
            <>
              <div className="absolute left-[8em] top-[9em] w-[64em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
                <BrowserFrame url="yourbrand.az">
                  <ShopScreen palette={p} brandName="Brand" title="Digital-first" cta="Start" />
                </BrowserFrame>
              </div>
              <Panel className="absolute right-[4em] top-[4em] flex items-center gap-[0.8em] py-[0.7em] pl-[0.7em] pr-[1.3em]">
                <span className="grid size-[2.6em] place-items-center rounded-full bg-mint text-[0.9em] font-bold text-mint-ink">98</span>
                <span className="text-[0.95em] font-semibold">Lighthouse</span>
              </Panel>
              <Orb className="absolute bottom-[6em] left-[3em] size-[7em]" color={p.brand} highlight="#cfd9ff" />
            </>
          )}
          {id === "mobile" && (
            <>
              <div className="absolute left-[16em] top-[8em] h-[46em] w-[22em] -rotate-[6deg] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-rotate-[8deg]">
                <PhoneFrame className="h-full">
                  <HealthScreen palette={p} doctor="Your next booking" />
                </PhoneFrame>
              </div>
              <div className="absolute left-[41em] top-[5em] h-[46em] w-[22em] rotate-[5deg] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[7deg]">
                <PhoneFrame className="h-full" dark>
                  <FitnessScreen palette={{ ...p, brand: "#ffb38f" }} />
                </PhoneFrame>
              </div>
            </>
          )}
          {id === "ai" && (
            <>
              <Ring className="absolute left-[6em] top-[5em] size-[22em]" color={p.brand} thickness="16%" />
              <Panel className="absolute left-[20em] top-[8em] h-[33em] w-[42em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
                <div className="h-full text-[1.4em]">
                  <ChatScreen palette={p} title="AI Agent" user="Summarise this contract" bot="Done ✅ 3 key risks found: payment terms, liability cap and auto-renewal." />
                </div>
              </Panel>
              <Orb className="absolute bottom-[7em] right-[5em] size-[7em]" color={p.brand} highlight="#e2dbff" />
            </>
          )}
          {id === "crm" && (
            <>
              <div className="absolute left-[5em] top-[8em] h-[40em] w-[64em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1em]">
                <BrowserFrame url="erp.yourcompany.az" className="h-full">
                  <KanbanScreen palette={p} />
                </BrowserFrame>
              </div>
              <Panel className="absolute bottom-[4em] right-[3em] w-[25em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-[1.6em]">
                <DashboardScreen palette={p} compact />
              </Panel>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
