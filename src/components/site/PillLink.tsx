import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  signal: "bg-signal text-ink",
  ink: "bg-ink text-bone",
  bone: "bg-bone text-ink",
  outline: "border-2 border-current bg-transparent",
} as const;

const SIZES = {
  md: "px-[1.1em] py-[0.6em] text-[0.9rem]",
  lg: "px-[1.4em] py-[0.85em] text-[1.05rem]",
  xl: "px-[1.6em] py-[1em] text-[clamp(1.05rem,1.6vw,1.3rem)]",
} as const;

/**
 * A's pill button as a link. Instant press feedback (scale .97), a small lift
 * on hover for real pointers only, ease-out from the motion tokens.
 */
export function pillClass(variant: keyof typeof VARIANTS = "signal", size: keyof typeof SIZES = "md") {
  return cn(
    "inline-flex items-center gap-[0.4em] rounded-pill font-semibold",
    "transition-[transform,background-color,color] duration-[var(--dur-press)] ease-out",
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]",
    "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current",
    VARIANTS[variant],
    SIZES[size]
  );
}

export default function PillLink({
  variant = "signal",
  size = "md",
  arrow = false,
  className,
  children,
  ...rest
}: ComponentProps<typeof Link> & { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES; arrow?: boolean }) {
  return (
    <Link className={cn(pillClass(variant, size), className)} {...rest}>
      {children}
      {arrow && <ArrowUpRight className="size-[1.15em]" aria-hidden />}
    </Link>
  );
}
