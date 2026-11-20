import { ArrowUp, Bell, CalendarDays, Heart, Home, Lock, Search, ShoppingBag, Sparkles, User } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Coded UI mockups. Everything is sized in `em` so a whole composition scales
 * from a single font-size (set with container-query units by the parent).
 * They are decorative — always render inside an aria-hidden wrapper.
 */

export interface Palette {
  brand: string;
  surface: string;
  ink: string;
}

const frameShadow =
  "0 0.15em 0.4em rgb(11 11 16 / 0.05), 0 1.2em 2.4em -1em rgb(11 11 16 / 0.18), 0 3.5em 6em -3em rgb(11 11 16 / 0.32)";

/* ───────────────────────── Frames ───────────────────────── */

export function BrowserFrame({ url, children, className, style }: { url: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={cn("overflow-hidden rounded-[1.1em] bg-white ring-1 ring-black/[0.07]", className)}
      style={{ boxShadow: frameShadow, ...style }}
    >
      <div className="flex h-[2.5em] items-center gap-[0.45em] border-b border-black/[0.06] bg-[#fafafa] px-[1em]">
        <span className="size-[0.68em] rounded-full bg-[#ff5f57]" />
        <span className="size-[0.68em] rounded-full bg-[#febc2e]" />
        <span className="size-[0.68em] rounded-full bg-[#28c840]" />
        <div className="mx-auto flex h-[1.55em] w-[42%] items-center justify-center gap-[0.4em] rounded-[0.45em] bg-black/[0.045] font-mono text-[0.78em] text-muted">
          <Lock className="size-[0.85em]" strokeWidth={2.4} />
          {url}
        </div>
        <span className="w-[2.8em]" />
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className, style, dark }: { children: ReactNode; className?: string; style?: CSSProperties; dark?: boolean }) {
  return (
    <div className={cn("relative rounded-[2.7em] bg-[#141419] p-[0.5em]", className)} style={{ boxShadow: frameShadow, ...style }}>
      <div className={cn("relative h-full overflow-hidden rounded-[2.25em]", dark ? "bg-[#0d0f08]" : "bg-white")}>
        <div className="absolute left-1/2 top-[0.6em] z-20 h-[1.45em] w-[5.2em] -translate-x-1/2 rounded-full bg-[#141419]" />
        <StatusBar dark={dark} />
        {children}
      </div>
    </div>
  );
}

function StatusBar({ dark }: { dark?: boolean }) {
  return (
    <div className={cn("flex h-[2.7em] items-end justify-between px-[1.6em] pb-[0.3em] text-[0.82em] font-semibold", dark ? "text-white" : "text-ink")}>
      <span>9:41</span>
      <span className="flex items-center gap-[0.3em]">
        <span className="flex items-end gap-[0.12em]">
          {[0.4, 0.6, 0.8, 1].map((h) => (
            <span key={h} className="w-[0.22em] rounded-[0.1em] bg-current" style={{ height: `${h * 0.75}em` }} />
          ))}
        </span>
        <span className="h-[0.7em] w-[1.4em] rounded-[0.22em] border-[0.1em] border-current p-[0.08em]">
          <span className="block h-full w-3/4 rounded-[0.1em] bg-current" />
        </span>
      </span>
    </div>
  );
}

/** Floating glass card used for chips, chat panels and widgets. */
export function Panel({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={cn("rounded-[1.2em] bg-white ring-1 ring-black/[0.06]", className)}
      style={{ boxShadow: frameShadow, ...style }}
    >
      {children}
    </div>
  );
}

function Bar({ w, className, style }: { w: string; className?: string; style?: CSSProperties }) {
  return <span className={cn("block h-[0.55em] rounded-full bg-black/[0.08]", className)} style={{ width: w, ...style }} />;
}

/* ───────────────────────── Jewellery art (Kəhrəba) ───────────────────────── */

function Jewel({ variant, brand }: { variant: number; brand: string }) {
  const gold = `linear-gradient(140deg, color-mix(in oklab, ${brand} 45%, #fff), ${brand} 45%, color-mix(in oklab, ${brand} 65%, #000))`;
  if (variant === 0)
    return (
      <div className="relative size-[56%]">
        <div className="absolute inset-0 rounded-full" style={{ background: gold, mask: "radial-gradient(farthest-side, transparent 72%, #000 73%)", WebkitMask: "radial-gradient(farthest-side, transparent 72%, #000 73%)" }} />
        <div className="absolute left-1/2 top-[-12%] size-[26%] -translate-x-1/2 rotate-45 rounded-[0.2em] bg-gradient-to-br from-white via-[#cfe9ff] to-[#7fb6ff] shadow-[0_0.3em_0.6em_rgb(0_0_0/0.15)]" />
      </div>
    );
  if (variant === 1)
    return (
      <div className="relative flex h-[70%] w-[40%] flex-col items-center">
        <div className="h-[45%] w-px bg-gradient-to-b from-transparent" style={{ backgroundColor: brand }} />
        <div className="size-[60%] rounded-full" style={{ background: gold, boxShadow: "0 0.4em 0.8em rgb(0 0 0 / 0.15)" }} />
      </div>
    );
  if (variant === 2)
    return (
      <div className="flex gap-[8%]">
        {[0, 1].map((i) => (
          <div key={i} className="h-[2.8em] w-[1.4em] rounded-b-full rounded-t-[0.4em]" style={{ background: gold, boxShadow: "0 0.4em 0.8em rgb(0 0 0 / 0.15)" }} />
        ))}
      </div>
    );
  return (
    <div className="relative size-[60%] rounded-full" style={{ background: gold, mask: "radial-gradient(farthest-side, transparent 80%, #000 81%)", WebkitMask: "radial-gradient(farthest-side, transparent 80%, #000 81%)" }}>
      <div className="absolute inset-[8%] rounded-full border-[0.25em] border-dotted border-white/80" />
    </div>
  );
}

/* ───────────────────────── Screens ───────────────────────── */

export function ShopScreen({ palette, title = "Autumn collection", cta = "Add to cart", brandName = "Kəhrəba" }: { palette: Palette; title?: string; cta?: string; brandName?: string }) {
  const { brand, surface, ink } = palette;
  const prices = ["1 240", "860", "2 150", "540"];
  return (
    <div className="flex flex-col gap-[1.4em] bg-white p-[1.6em]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-[0.5em] text-[1.25em] font-semibold tracking-[-0.03em]" style={{ color: ink }}>
          <span className="size-[0.7em] rounded-full" style={{ background: brand }} />
          {brandName}
        </span>
        <div className="flex items-center gap-[1.4em]">
          <Bar w="3.2em" />
          <Bar w="3.8em" />
          <Bar w="2.8em" />
        </div>
        <div className="flex items-center gap-[0.8em] text-ink/70">
          <Search className="size-[1.1em]" />
          <span className="relative">
            <ShoppingBag className="size-[1.1em]" />
            <span className="absolute -right-[0.45em] -top-[0.4em] grid size-[0.95em] place-items-center rounded-full text-[0.6em] font-bold text-white" style={{ background: brand }}>
              2
            </span>
          </span>
        </div>
      </div>

      <div className="relative flex items-center overflow-hidden rounded-[1.1em] p-[1.8em]" style={{ background: surface }}>
        <div className="relative z-10 w-[55%]">
          <span className="font-mono text-[0.7em] uppercase tracking-[0.14em]" style={{ color: brand }}>
            New · 2026
          </span>
          <p className="mt-[0.4em] text-[2em] font-semibold leading-[1.02] tracking-[-0.04em]" style={{ color: ink }}>
            {title}
          </p>
          <span className="mt-[1em] inline-flex h-[2.3em] items-center rounded-full px-[1.2em] text-[0.85em] font-medium text-white" style={{ background: ink }}>
            {cta}
          </span>
        </div>
        <div className="absolute right-[6%] top-1/2 grid size-[11em] -translate-y-1/2 place-items-center rounded-full bg-white/60">
          <Jewel variant={0} brand={brand} />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-[0.9em]">
        {prices.map((price, i) => (
          <div key={price} className="flex flex-col gap-[0.5em]">
            <div className="grid aspect-square place-items-center rounded-[0.8em] bg-[#f6f5f2]">
              <Jewel variant={i} brand={brand} />
            </div>
            <Bar w="80%" />
            <span className="text-[0.8em] font-semibold" style={{ color: ink }}>
              {price} AZN
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EstateScreen({ palette }: { palette: Palette }) {
  const { brand, surface, ink } = palette;
  return (
    <div className="grid grid-cols-[1.1fr_1fr] gap-[1.2em] bg-white p-[1.6em]">
      <div className="relative overflow-hidden rounded-[1em]" style={{ background: `linear-gradient(180deg, ${surface}, #fff)` }}>
        {/* Building */}
        <div className="absolute bottom-0 left-[14%] h-[82%] w-[34%] rounded-t-[0.5em]" style={{ background: ink }}>
          <div className="absolute inset-[10%] opacity-60" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 0.9em, rgb(255 255 255 / 0.35) 0.9em 1.3em), repeating-linear-gradient(90deg, transparent 0 0.6em, " + ink + " 0.6em 0.9em)" }} />
        </div>
        <div className="absolute bottom-0 left-[52%] h-[60%] w-[30%] rounded-t-[0.5em]" style={{ background: brand }}>
          <div className="absolute inset-[12%] opacity-50" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 0.9em, rgb(255 255 255 / 0.45) 0.9em 1.3em)" }} />
        </div>
        <div className="absolute bottom-[38%] left-[22%] h-[1.4em] w-[18%] rounded-[0.3em] ring-[0.18em] ring-white" style={{ background: brand }} />
        <span className="absolute left-[1em] top-[1em] rounded-full bg-white px-[0.8em] py-[0.35em] text-[0.7em] font-semibold" style={{ color: ink }}>
          3D tour
        </span>
      </div>
      <div className="flex flex-col gap-[0.9em]">
        <span className="font-mono text-[0.7em] uppercase tracking-[0.14em]" style={{ color: brand }}>
          Sahil Residence
        </span>
        <p className="text-[1.6em] font-semibold leading-[1.05] tracking-[-0.04em]" style={{ color: ink }}>
          3+1 · 142 m²
        </p>
        <div className="grid grid-cols-3 gap-[0.5em]">
          {["12", "Sea", "2027"].map((v) => (
            <div key={v} className="rounded-[0.6em] bg-[#f5f5f2] p-[0.6em] text-center text-[0.75em] font-semibold" style={{ color: ink }}>
              {v}
            </div>
          ))}
        </div>
        <div className="space-y-[0.45em]">
          <Bar w="100%" />
          <Bar w="86%" />
          <Bar w="64%" />
        </div>
        <span className="mt-auto inline-flex h-[2.4em] items-center justify-center rounded-full text-[0.85em] font-medium text-white" style={{ background: brand }}>
          Request a viewing
        </span>
      </div>
    </div>
  );
}

export function DashboardScreen({ palette, title = "Sales pipeline", revenueLabel = "Monthly revenue", compact }: { palette: Palette; title?: string; revenueLabel?: string; compact?: boolean }) {
  const { brand, ink } = palette;
  const stages = [
    { w: 100, v: "248" },
    { w: 78, v: "184" },
    { w: 54, v: "97" },
    { w: 34, v: "61" },
  ];
  const spark = "M0 30 L12 26 L24 28 L36 18 L48 21 L60 12 L72 15 L84 6 L100 3";
  return (
    <div className="flex h-full flex-col gap-[1.1em] p-[1.4em]">
      <div className="flex items-center justify-between">
        <span className="text-[0.95em] font-semibold tracking-[-0.02em]" style={{ color: ink }}>
          {title}
        </span>
        <span className="rounded-full bg-black/[0.05] px-[0.7em] py-[0.25em] font-mono text-[0.65em] text-muted">Q4 · 2026</span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[0.7em] text-muted">{revenueLabel}</p>
          <p className="text-[1.9em] font-semibold leading-none tracking-[-0.04em]" style={{ color: ink }}>
            ₼ 248K
          </p>
        </div>
        <span className="rounded-full bg-mint px-[0.6em] py-[0.2em] text-[0.7em] font-semibold text-mint-ink">+18.4%</span>
      </div>
      <svg viewBox="0 0 100 34" className="h-[3.2em] w-full overflow-visible" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`spark-${brand.slice(1)}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={brand} stopOpacity="0.25" />
            <stop offset="1" stopColor={brand} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${spark} L100 34 L0 34 Z`} fill={`url(#spark-${brand.slice(1)})`} />
        <path d={spark} fill="none" stroke={brand} strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
      </svg>
      {!compact && (
        <div className="space-y-[0.55em]">
          {stages.map((s, i) => (
            <div key={s.v} className="flex items-center gap-[0.7em]">
              <div className="h-[1.5em] flex-1">
                <div
                  className="h-full origin-left rounded-[0.4em]"
                  style={{ width: `${s.w}%`, background: brand, opacity: 1 - i * 0.2 }}
                />
              </div>
              <span className="w-[2em] text-right font-mono text-[0.7em] text-muted">{s.v}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function KanbanScreen({ palette }: { palette: Palette }) {
  const { brand, ink, surface } = palette;
  const cols = [3, 2, 3];
  return (
    <div className="grid h-full grid-cols-[4.2em_1fr] bg-white">
      <div className="flex flex-col items-center gap-[1em] border-r border-black/[0.06] bg-[#fafafa] py-[1.2em]">
        <span className="size-[1.7em] rounded-[0.5em]" style={{ background: ink }} />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="size-[1.3em] rounded-[0.4em]" style={{ background: i === 1 ? brand : "rgb(11 11 16 / 0.08)" }} />
        ))}
      </div>
      <div className="flex flex-col gap-[1em] p-[1.3em]">
        <div className="flex items-center justify-between">
          <span className="text-[1.1em] font-semibold tracking-[-0.02em]" style={{ color: ink }}>
            Orders · Baku → Tbilisi
          </span>
          <span className="rounded-full px-[0.7em] py-[0.25em] text-[0.65em] font-semibold text-white" style={{ background: brand }}>
            Live
          </span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-[0.8em]">
          {cols.map((n, c) => (
            <div key={c} className="flex flex-col gap-[0.6em] rounded-[0.8em] p-[0.6em]" style={{ background: surface }}>
              <Bar w="50%" style={{ background: ink, opacity: 0.25 }} />
              {Array.from({ length: n }).map((_, i) => (
                <div key={i} className="space-y-[0.4em] rounded-[0.6em] bg-white p-[0.6em] shadow-[0_0.1em_0.3em_rgb(0_0_0/0.06)]">
                  <Bar w="85%" />
                  <Bar w="55%" />
                  <div className="flex items-center justify-between pt-[0.2em]">
                    <span className="size-[1em] rounded-full" style={{ background: i % 2 ? brand : ink, opacity: 0.7 }} />
                    <span className="font-mono text-[0.55em] text-muted">#{1024 + c * 7 + i}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChatScreen({
  palette,
  title = "Bulud AI",
  status = "Online",
  user = "How can I raise my card limit?",
  bot = "Open “Cards” in the app and tap “Change limit”. Shall I open it for you?",
  input = "Type a message…",
}: {
  palette: Palette;
  title?: string;
  status?: string;
  user?: string;
  bot?: string;
  input?: string;
}) {
  const { brand, ink } = palette;
  return (
    <div className="flex h-full flex-col gap-[0.9em] p-[1.2em]">
      <div className="flex items-center gap-[0.7em] border-b border-black/[0.06] pb-[0.9em]">
        <span className="grid size-[2.3em] place-items-center rounded-full text-white" style={{ background: `linear-gradient(135deg, ${brand}, ${ink})` }}>
          <Sparkles className="size-[1.1em]" />
        </span>
        <div>
          <p className="text-[0.95em] font-semibold leading-tight" style={{ color: ink }}>
            {title}
          </p>
          <p className="flex items-center gap-[0.35em] text-[0.7em] text-muted">
            <span className="size-[0.5em] rounded-full bg-emerald-500" />
            {status}
          </p>
        </div>
      </div>
      <div className="ml-auto max-w-[80%] rounded-[1em] rounded-br-[0.3em] px-[0.9em] py-[0.6em] text-[0.8em] leading-snug text-white" style={{ background: ink }}>
        {user}
      </div>
      <div className="max-w-[86%] rounded-[1em] rounded-bl-[0.3em] bg-black/[0.045] px-[0.9em] py-[0.6em] text-[0.8em] leading-snug text-ink">
        {bot}
      </div>
      <div className="flex w-fit gap-[0.3em] rounded-full bg-black/[0.045] px-[0.8em] py-[0.6em]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[0.45em] rounded-full bg-ink/60 animate-[typing_1.2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
      <div className="mt-auto flex items-center gap-[0.5em] rounded-full bg-black/[0.045] py-[0.35em] pl-[1em] pr-[0.35em]">
        <span className="flex-1 text-[0.75em] text-muted">{input}</span>
        <span className="grid size-[1.9em] place-items-center rounded-full text-white" style={{ background: brand }}>
          <ArrowUp className="size-[1em]" strokeWidth={2.5} />
        </span>
      </div>
    </div>
  );
}

export function HealthScreen({
  palette,
  greeting = "Good morning",
  next = "Next appointment",
  doctor = "Dr. Gunay Ahmadova",
}: {
  palette: Palette;
  greeting?: string;
  next?: string;
  doctor?: string;
}) {
  const { brand, surface, ink } = palette;
  return (
    <div className="flex h-[calc(100%-2.7em)] flex-col gap-[1em] px-[1.1em] pb-[1em] pt-[0.6em]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[0.7em] text-muted">{greeting}</p>
          <p className="text-[1.15em] font-semibold tracking-[-0.03em]" style={{ color: ink }}>
            Aysel 👋
          </p>
        </div>
        <span className="relative grid size-[2.2em] place-items-center rounded-full bg-black/[0.05]">
          <Bell className="size-[1em] text-ink/70" />
          <span className="absolute right-[0.45em] top-[0.45em] size-[0.45em] rounded-full" style={{ background: brand }} />
        </span>
      </div>
      <div className="rounded-[1.1em] p-[1em] text-white" style={{ background: `linear-gradient(150deg, ${brand}, color-mix(in oklab, ${brand} 70%, #000))` }}>
        <p className="text-[0.68em] opacity-80">{next}</p>
        <p className="mt-[0.2em] text-[0.95em] font-semibold leading-tight">{doctor}</p>
        <div className="mt-[0.8em] flex gap-[0.4em]">
          <span className="flex items-center gap-[0.3em] rounded-full bg-white/20 px-[0.6em] py-[0.25em] text-[0.62em]">
            <CalendarDays className="size-[1em]" /> 24.11
          </span>
          <span className="rounded-full bg-white/20 px-[0.6em] py-[0.25em] text-[0.62em]">10:30</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-[0.6em]">
        {[Heart, CalendarDays, Sparkles, User].map((I, i) => (
          <div key={i} className="flex flex-col gap-[0.6em] rounded-[0.9em] p-[0.8em]" style={{ background: i === 0 ? surface : "#f6f6f4" }}>
            <I className="size-[1.1em]" style={{ color: i === 0 ? brand : ink }} />
            <Bar w="70%" />
          </div>
        ))}
      </div>
      <div className="mt-auto flex justify-around rounded-full bg-black/[0.04] py-[0.6em]">
        {[Home, CalendarDays, Heart, User].map((I, i) => (
          <I key={i} className="size-[1.1em]" style={{ color: i === 0 ? brand : "rgb(11 11 16 / 0.35)" }} />
        ))}
      </div>
    </div>
  );
}

export function FitnessScreen({ palette }: { palette: Palette }) {
  const { brand } = palette;
  const rings = [
    { r: 40, p: 0.78, c: brand },
    { r: 31, p: 0.62, c: "#ff6b4a" },
    { r: 22, p: 0.9, c: "#7c9cff" },
  ];
  return (
    <div className="flex h-[calc(100%-2.7em)] flex-col gap-[1em] px-[1.1em] pb-[1em] pt-[0.6em] text-white">
      <p className="text-[1.15em] font-semibold tracking-[-0.03em]">Today</p>
      <div className="relative mx-auto aspect-square w-[78%]">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90">
          {rings.map((ring) => (
            <g key={ring.r}>
              <circle cx="50" cy="50" r={ring.r} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="7" />
              <circle
                cx="50"
                cy="50"
                r={ring.r}
                fill="none"
                stroke={ring.c}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * ring.r * ring.p} ${2 * Math.PI * ring.r}`}
              />
            </g>
          ))}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-[1.6em] font-semibold leading-none tracking-[-0.04em]">78%</p>
            <p className="text-[0.6em] text-white/50">goal</p>
          </div>
        </div>
      </div>
      <div className="rounded-[1em] p-[0.9em]" style={{ background: brand, color: "#0f1404" }}>
        <p className="text-[0.62em] font-semibold uppercase tracking-[0.1em] opacity-70">AI plan · Day 12</p>
        <p className="mt-[0.2em] text-[0.95em] font-semibold leading-tight">Upper body · 42 min</p>
      </div>
      <div className="grid grid-cols-3 gap-[0.5em]">
        {["512", "8.2k", "64"].map((v, i) => (
          <div key={v} className="rounded-[0.8em] bg-white/[0.07] p-[0.6em]">
            <p className="text-[0.9em] font-semibold">{v}</p>
            <p className="text-[0.55em] text-white/70">{["kcal", "steps", "bpm"][i]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
