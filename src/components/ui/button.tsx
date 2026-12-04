import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

const base =
  // On phones a long label may wrap to two lines instead of pushing the button out of its box.
  "group/btn relative inline-flex max-w-full shrink-0 items-center justify-center gap-2.5 text-center sm:whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,box-shadow,transform] duration-300 ease-[var(--ease-out-quart)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<Size, string> = {
  sm: "min-h-10 py-1.5 pl-4 pr-4 text-sm leading-tight",
  md: "min-h-12 py-2 pl-6 pr-6 text-[0.95rem] leading-tight",
  lg: "min-h-14 py-2 pl-7 pr-7 text-base leading-tight",
};

const withArrowPad: Record<Size, string> = {
  sm: "pr-1.5",
  md: "pr-2",
  lg: "pr-2",
};

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white shadow-[0_10px_30px_-12px_rgb(11_11_16/0.55)] hover:bg-ink-soft",
  accent: "bg-accent-strong text-white shadow-glow hover:bg-accent-hover",
  secondary: "bg-white text-ink ring-1 ring-line-strong hover:bg-mist hover:ring-ink/20",
  ghost: "text-ink hover:bg-cloud",
  light: "bg-white text-ink hover:bg-white/90",
  "outline-light": "text-white ring-1 ring-white/25 hover:bg-white/10",
};

const arrowBubble: Record<Variant, string> = {
  primary: "bg-white/12 text-white",
  accent: "bg-white/20 text-white",
  secondary: "bg-ink text-white",
  ghost: "bg-ink text-white",
  light: "bg-ink text-white",
  "outline-light": "bg-white text-ink",
};

const bubbleSize: Record<Size, string> = {
  sm: "size-7",
  md: "size-8",
  lg: "size-10",
};

/** Arrow that slides out and back in on hover. */
export function ArrowSwap({ className }: { className?: string }) {
  return (
    <span className={cn("relative block size-4 overflow-hidden", className)} aria-hidden="true">
      <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:-translate-y-full group-hover/btn:translate-x-full group-hover:-translate-y-full group-hover:translate-x-full" />
      <ArrowUpRight className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

function Inner({ variant = "primary", size = "md", arrow, icon, children }: CommonProps) {
  return (
    <>
      {icon}
      <span className="min-w-0">{children}</span>
      {arrow && (
        <span
          className={cn(
            "grid shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:scale-105",
            arrowBubble[variant],
            bubbleSize[size],
          )}
        >
          <ArrowSwap />
        </span>
      )}
    </>
  );
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  arrow,
  className,
}: Pick<CommonProps, "variant" | "size" | "arrow" | "className">) {
  return cn(base, sizes[size], arrow && withArrowPad[size], variants[variant], className);
}

type LinkProps = CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">;

export function ButtonLink({ variant, size, arrow, icon, className, children, ...props }: LinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, arrow, className })} {...props}>
      <Inner variant={variant} size={size} arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

type AnchorProps = CommonProps & Omit<ComponentProps<"a">, "className" | "children">;

export function ButtonAnchor({ variant, size, arrow, icon, className, children, ...props }: AnchorProps) {
  return (
    <a className={buttonClasses({ variant, size, arrow, className })} {...props}>
      <Inner variant={variant} size={size} arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}

type NativeProps = CommonProps & Omit<ComponentProps<"button">, "className" | "children">;

export function Button({ variant, size, arrow, icon, className, children, type = "button", ...props }: NativeProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, arrow, className })} {...props}>
      <Inner variant={variant} size={size} arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
