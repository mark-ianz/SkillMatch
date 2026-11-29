import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "group inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:active:scale-100";

const variants = {
  /** Vermilion with ink text (4.5:1). */
  brand: "bg-brand text-brand-foreground hover:bg-foreground hover:text-background",
  ink: "bg-foreground text-background hover:bg-brand hover:text-brand-foreground",
  outline: "border border-foreground/25 text-foreground hover:border-foreground hover:bg-accent",
  link: "h-auto px-0 text-foreground underline decoration-border decoration-1 underline-offset-4 hover:decoration-brand",
} as const;

export default function LedgerButton({
  href,
  children,
  variant = "brand",
  arrow = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      {arrow && (
        <ArrowRight
          className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden
        />
      )}
    </Link>
  );
}
