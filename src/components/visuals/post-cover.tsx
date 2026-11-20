import type { PostMeta } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Generative editorial covers for blog posts — deterministic SVG art,
 * zero image weight. Replace with real images by adding a `cover.src` later.
 */
export function PostCover({ cover, className, label }: { cover: PostMeta["cover"]; className?: string; label?: string }) {
  const { variant, from, to } = cover;
  const id = `${variant}-${from.slice(1)}`;
  return (
    <div aria-hidden="true" className={cn("relative isolate overflow-hidden bg-mist", className)}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
          <radialGradient id={`r-${id}`} cx="0.3" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="0.35" stopColor={to} />
            <stop offset="1" stopColor={from} />
          </radialGradient>
        </defs>
        <rect width="400" height="300" style={{ fill: `color-mix(in oklab, ${to} 18%, #fff)` }} />

        {variant === "grid" && (
          <g>
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 8 }).map((__, c) => {
                const on = (r * 3 + c * 5) % 7 < 3;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={24 + c * 46}
                    y={22 + r * 44}
                    width="34"
                    height="34"
                    rx={(r + c) % 3 === 0 ? 17 : 8}
                    fill={on ? `url(#g-${id})` : "rgb(255 255 255 / 0.7)"}
                    opacity={on ? 1 : 0.9}
                  />
                );
              }),
            )}
          </g>
        )}

        {variant === "orbit" && (
          <g>
            {[150, 110, 70].map((r, i) => (
              <ellipse key={r} cx="200" cy="150" rx={r * 1.25} ry={r * 0.62} fill="none" stroke={from} strokeOpacity={0.25 + i * 0.15} strokeWidth="1.5" transform={`rotate(${-18 + i * 14} 200 150)`} />
            ))}
            <circle cx="200" cy="150" r="56" fill={`url(#r-${id})`} />
            <circle cx="318" cy="104" r="12" fill={from} />
            <circle cx="96" cy="196" r="8" fill={from} opacity="0.7" />
            <circle cx="268" cy="218" r="5" fill={from} opacity="0.5" />
          </g>
        )}

        {variant === "blocks" && (
          <g>
            {[
              [40, 170, 90, 90],
              [140, 120, 90, 140],
              [240, 60, 90, 200],
              [140, 40, 90, 70],
            ].map(([x, y, w, h], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} rx="18" fill={i === 2 ? `url(#g-${id})` : "rgb(255 255 255 / 0.85)"} stroke={from} strokeOpacity="0.25" />
            ))}
            <circle cx="330" cy="70" r="26" fill={from} opacity="0.9" />
          </g>
        )}

        {variant === "rings" && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={140 + i * 32} cy="150" r={110 - i * 10} fill="none" stroke={`url(#g-${id})`} strokeWidth={14 - i * 2} opacity={1 - i * 0.12} />
            ))}
          </g>
        )}

        {variant === "bars" && (
          <g>
            {[60, 110, 90, 160, 130, 200, 230].map((h, i) => (
              <rect key={i} x={46 + i * 46} y={260 - h} width="30" height={h} rx="15" fill={i === 6 ? `url(#g-${id})` : from} opacity={i === 6 ? 1 : 0.18 + i * 0.09} />
            ))}
            <path d="M56 210 C 140 190, 190 140, 260 110 S 330 60, 350 40" fill="none" stroke={from} strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {variant === "waves" && (
          <g>
            {Array.from({ length: 9 }).map((_, i) => (
              <path
                key={i}
                d={`M -20 ${90 + i * 18} C 80 ${50 + i * 18}, 160 ${150 + i * 18}, 240 ${100 + i * 18} S 380 ${60 + i * 18}, 430 ${110 + i * 18}`}
                fill="none"
                stroke={i === 4 ? "#ff4b2b" : from}
                strokeOpacity={i === 4 ? 1 : 0.12 + i * 0.06}
                strokeWidth={i === 4 ? 4 : 2}
              />
            ))}
          </g>
        )}
      </svg>
      {label && (
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink shadow-soft">
          {label}
        </span>
      )}
    </div>
  );
}

/** Abstract geometric portrait used until real team photos are added. */
export function TeamPortrait({ name, hue, className, initials: showInitials = true }: { name: string; hue: number; className?: string; initials?: boolean }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  const c1 = `hsl(${hue} 85% 62%)`;
  const c2 = `hsl(${(hue + 40) % 360} 80% 92%)`;
  return (
    <div aria-hidden="true" className={cn("relative isolate overflow-hidden", className)} style={{ background: c2 }}>
      <div className="absolute -bottom-[18%] left-1/2 h-[62%] w-[78%] -translate-x-1/2 rounded-t-full" style={{ background: `linear-gradient(180deg, ${c1}, hsl(${hue} 60% 40%))` }} />
      <div className="absolute left-1/2 top-[18%] size-[34%] -translate-x-1/2 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #fff, ${c1} 60%, hsl(${hue} 60% 38%))` }} />
      {showInitials && <span className="absolute bottom-3 right-4 font-mono text-xs font-medium tracking-widest text-ink/50">{initials}</span>}
    </div>
  );
}
