import { Smartphone } from "lucide-react";
import type { ServiceMeta } from "@/content/types";
import { cn } from "@/lib/utils";
import {
  BrowserFrame,
  ChatScreen,
  DashboardScreen,
  FitnessScreen,
  HealthScreen,
  KanbanScreen,
  Panel,
  PhoneFrame,
  ShopScreen,
  type Palette,
} from "./mockups";
import { Orb, Ring } from "./shapes";

/**
 * Service artwork composed from coded mockups in the service tone. Designed on
 * an 80em-wide canvas that scales with the container (container-query units).
 * Generic "your brand" screens only — never client work.
 */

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
                <span className="grid size-[2.6em] place-items-center rounded-full bg-mint text-mint-ink">
                  <Smartphone className="size-[1.2em]" />
                </span>
                <span className="text-[0.95em] font-semibold">Mobile-first</span>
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
