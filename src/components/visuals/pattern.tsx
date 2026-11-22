import { cn } from "@/lib/utils";

/**
 * Decorative field built from the four logo primitives (used on the 404 page).
 * Deterministic (no randomness) so server and client output always match.
 */
export function PatternField({ cols = 14, rows = 5, className }: { cols?: number; rows?: number; className?: string }) {
  const cell = 40;
  const gap = 6;
  const size = cell + gap;
  const tiles: { x: number; y: number; kind: number; rot: number; fill: string }[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Mirror around the centre column for a symmetric composition.
      const mc = Math.min(c, cols - 1 - c);
      const mr = Math.min(r, rows - 1 - r);
      const seed = (mc * 7 + mr * 13 + mc * mr * 3) % 11;
      const kind = seed % 4;
      const rot = ((mc + mr) % 4) * 90 * (c < cols / 2 ? 1 : -1);
      const centre = mc >= cols / 2 - 2 && mr === Math.floor(rows / 2);
      const fill = centre || seed === 3 ? "var(--color-accent)" : seed % 3 === 0 ? "var(--color-ink)" : seed % 2 ? "#e4e4e9" : "#cfcfd8";
      tiles.push({ x: c * size, y: r * size, kind, rot, fill });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${cols * size - gap} ${rows * size - gap}`}
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
    >
      {tiles.map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.rot} ${cell / 2} ${cell / 2})`}>
          {t.kind === 0 && <path d={`M${cell} ${cell}H0A${cell} ${cell} 0 0 1 ${cell} 0Z`} fill={t.fill} />}
          {t.kind === 1 && <circle cx={cell / 2} cy={cell / 2} r={cell / 2} fill={t.fill} />}
          {t.kind === 2 && <rect width={cell} height={cell} rx={cell * 0.28} fill={t.fill} />}
          {t.kind === 3 && <path d={`M0 0H${cell}V${cell / 2}A${cell / 2} ${cell / 2} 0 0 1 0 ${cell / 2}Z`} fill={t.fill} />}
        </g>
      ))}
    </svg>
  );
}
