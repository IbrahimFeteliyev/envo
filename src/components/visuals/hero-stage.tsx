"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { usePointerParallax } from "@/components/motion/interactive";
import { cn } from "@/lib/utils";

export interface StageLayer {
  id: string;
  node: ReactNode;
  /** Absolute position + size classes (mobile first, md: for desktop). */
  className: string;
  /** Parallax depth: negative = behind, 0 = base plane, >1 = closer to viewer. */
  depth: number;
  /** Entrance order. */
  order: number;
  float?: { duration: number; distance?: number; rotate?: number };
}

/**
 * Interactive 3D showcase: the whole scene tilts with the pointer, each layer
 * drifts by depth, and the stage "unfolds" from a perspective tilt as it
 * scrolls into place. Entrance + idle float are CSS-only.
 */
export function HeroStage({ layers, className }: { layers: StageLayer[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = usePointerParallax();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const scrollTilt = useTransform(scrollYProgress, [0.12, 0.48], [18, 0], { clamp: true });
  const scale = useTransform(scrollYProgress, [0.12, 0.48], [0.94, 1], { clamp: true });
  const rotateX = useTransform<number, number>([scrollTilt, pointer.y], ([s, p]) => s - p * 5);
  const rotateY = useTransform(pointer.x, (v) => v * 7);

  return (
    <div ref={ref} className={cn("@container relative [perspective:2400px]", className)} aria-hidden="true">
      <m.div
        className="relative mx-auto aspect-[4/3.9] w-full origin-[50%_10%] text-[2.1cqw] preserve-3d md:aspect-[16/8.6] md:text-[1cqw]"
        style={{ rotateX, rotateY, scale }}
      >
        {layers.map((layer) => (
          <Layer key={layer.id} layer={layer} px={pointer.x} py={pointer.y} />
        ))}
      </m.div>
    </div>
  );
}

function Layer({ layer, px, py }: { layer: StageLayer; px: MotionValue<number>; py: MotionValue<number> }) {
  const x = useTransform(px, (v) => v * layer.depth * 34);
  const y = useTransform(py, (v) => v * layer.depth * 24);
  const floatStyle = layer.float
    ? ({
        animation: `float ${layer.float.duration}s ease-in-out ${layer.order * -1.3}s infinite`,
        "--float-distance": `${layer.float.distance ?? -12}px`,
        "--float-rotate": `${layer.float.rotate ?? 0}deg`,
      } as CSSProperties)
    : undefined;

  return (
    <m.div className={cn("absolute", layer.className)} style={{ x, y, z: layer.depth * 70, zIndex: Math.round(layer.depth * 10) + 20 }}>
      <div className="fade-up h-full" style={{ "--i": layer.order + 3 } as CSSProperties}>
        <div className="h-full" style={floatStyle}>
          {layer.node}
        </div>
      </div>
    </m.div>
  );
}
