import { cn } from "@/lib/utils";

/**
 * Naxis mark — four modular primitives in a 2×2 grid, one per discipline
 * (web, mobile, AI, systems). Together they form a single "pattern" (naxış),
 * the accent quarter points forward. On hover the tiles shift like a pattern
 * being re-woven.
 */
export function LogoMark({ className, accent = "var(--color-accent)" }: { className?: string; accent?: string }) {
  const tile = "transition-transform duration-700 ease-[var(--ease-spring)] [transform-box:fill-box] [transform-origin:center]";
  return (
    <svg viewBox="0 0 40 40" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M18 18H0A18 18 0 0 1 18 0Z" fill="currentColor" className={cn(tile, "group-hover/logo:-rotate-90")} />
      <circle cx="31" cy="9" r="9" fill="currentColor" className={cn(tile, "group-hover/logo:scale-75")} />
      <rect x="0" y="22" width="18" height="18" rx="5" fill="currentColor" className={cn(tile, "group-hover/logo:rotate-45 group-hover/logo:scale-[0.8]")} />
      <path d="M22 22H40A18 18 0 0 1 22 40Z" fill={accent} className={cn(tile, "group-hover/logo:rotate-90")} />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "group/logo inline-flex items-center gap-2.5",
        tone === "dark" ? "text-ink" : "text-white",
        className,
      )}
    >
      <LogoMark className="size-[26px]" />
      <span className="text-[1.375rem] font-semibold leading-none tracking-[-0.055em]">naxis</span>
    </span>
  );
}
