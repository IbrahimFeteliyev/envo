import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Pure-CSS "3D" primitives — glossy orb, glass cube, torus ring and capsule.
 * No WebGL, no JS: they cost a few hundred bytes and never block rendering.
 */

export function Orb({
  className,
  color = "#ff4b2b",
  highlight = "#ffd2c6",
  style,
}: {
  className?: string;
  color?: string;
  highlight?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-full", className)}
      style={{
        background: `radial-gradient(circle at 30% 26%, #fff 0%, ${highlight} 14%, ${color} 52%, color-mix(in oklab, ${color} 62%, #000) 100%)`,
        boxShadow: `inset -0.6em -0.9em 1.6em rgb(0 0 0 / 0.22), inset 0.5em 0.6em 1.2em rgb(255 255 255 / 0.35), 0 2.2em 3.5em -1.4em color-mix(in oklab, ${color} 70%, transparent)`,
        ...style,
      }}
    />
  );
}

export function Ring({
  className,
  color = "#0b0b10",
  thickness = "26%",
  style,
}: {
  className?: string;
  color?: string;
  thickness?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-full", className)}
      style={{
        background: `conic-gradient(from 210deg, color-mix(in oklab, ${color} 55%, #fff), ${color} 30%, color-mix(in oklab, ${color} 70%, #000) 55%, ${color} 75%, color-mix(in oklab, ${color} 40%, #fff))`,
        mask: `radial-gradient(farthest-side, transparent calc(100% - ${thickness}), #000 calc(100% - ${thickness} + 1px))`,
        WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${thickness}), #000 calc(100% - ${thickness} + 1px))`,
        ...style,
      }}
    />
  );
}

export function Capsule({
  className,
  from = "#ffffff",
  to = "#d9d9e3",
  style,
}: {
  className?: string;
  from?: string;
  to?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-full", className)}
      style={{
        background: `linear-gradient(160deg, ${from} 0%, ${to} 100%)`,
        boxShadow:
          "inset 0 0.25em 0.5em rgb(255 255 255 / 0.9), inset 0 -0.5em 0.9em rgb(11 11 16 / 0.12), 0 1.6em 2.6em -1.2em rgb(11 11 16 / 0.35)",
        ...style,
      }}
    />
  );
}

/** Rotating frosted cube (CSS 3D). `size` in em. */
export function GlassCube({ size = 8, className, tint = "#ff4b2b" }: { size?: number; className?: string; tint?: string }) {
  const half = `${size / 2}em`;
  const faces = [
    `rotateY(0deg) translateZ(${half})`,
    `rotateY(90deg) translateZ(${half})`,
    `rotateY(180deg) translateZ(${half})`,
    `rotateY(-90deg) translateZ(${half})`,
    `rotateX(90deg) translateZ(${half})`,
    `rotateX(-90deg) translateZ(${half})`,
  ];
  return (
    <div aria-hidden="true" className={cn("[perspective:60em]", className)} style={{ width: `${size}em`, height: `${size}em` }}>
      <div className="relative size-full animate-[cube-spin_22s_linear_infinite] preserve-3d">
        {faces.map((transform, i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-[0.9em] border border-white/70"
            style={{
              transform,
              background: `linear-gradient(135deg, rgb(255 255 255 / 0.78), color-mix(in oklab, ${tint} ${i % 2 ? 22 : 12}%, rgb(255 255 255 / 0.35)))`,
              boxShadow: "inset 0 0 1.4em rgb(255 255 255 / 0.6)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
