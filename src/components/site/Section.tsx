import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Colour-block tones. Raw palette blocks are fixed in both themes; `page`
 * follows the theme. Each block opens a matching token scope (data-theme) so
 * text-muted-foreground, borders and shadcn parts inside read correctly.
 */
export type BlockTone = "ink" | "bone" | "signal" | "cobalt" | "butter" | "page";

export const BLOCK_TONES: Record<BlockTone, { className: string; theme?: "light" | "dark" }> = {
  ink: { className: "bg-ink text-bone", theme: "dark" },
  bone: { className: "bg-bone text-ink", theme: "light" },
  signal: { className: "bg-signal text-ink", theme: "light" },
  cobalt: { className: "bg-cobalt text-bone", theme: "dark" },
  butter: { className: "bg-butter text-ink", theme: "light" },
  page: { className: "bg-background text-foreground" },
};

/** Page-width container used by every A section: 1400px, 16px / 32px gutters. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1400px] px-4 sm:px-8", className)}>{children}</div>;
}

type SectionProps<T extends ElementType> = {
  as?: T;
  tone?: BlockTone;
  /** Wrap children in <Container>. Default true. */
  contained?: boolean;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "className" | "children">;

/** A full-bleed colour block. Vary tone and padding section to section for rhythm. */
export default function Section<T extends ElementType = "section">({
  as,
  tone = "page",
  contained = true,
  className,
  containerClassName,
  children,
  ...rest
}: SectionProps<T>) {
  const Comp = (as ?? "section") as ElementType;
  const t = BLOCK_TONES[tone];
  return (
    <Comp data-theme={t.theme} className={cn("relative overflow-x-clip py-[12vh]", t.className, className)} {...rest}>
      {contained ? <Container className={containerClassName}>{children}</Container> : children}
    </Comp>
  );
}

/**
 * Frame for real app components shown as examples on marketing pages:
 * a light token scope (so they render in their light skin on any block, in
 * both themes), not focusable or clickable (inert).
 */
export function DemoFrame({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div data-theme="light" inert className={cn("rounded-card bg-card text-left text-card-foreground", className)}>
      {children}
    </div>
  );
}
