import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Page-width container used by every public page. */
export function LedgerContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

/** Small uppercase mono label, e.g. "01 — How it works". */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground",
        className
      )}
    >
      {children}
    </p>
  );
}

/** Italic serif emphasis for a word inside a headline. */
export function Em({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <em className={cn("font-serif font-normal italic tracking-normal text-brand-strong", className)}>
      {children}
    </em>
  );
}

/**
 * Numbered ledger section: hairline rule on top, number + label on the left
 * (stacked on mobile), content on the right.
 */
export function LedgerSection({
  id,
  number,
  label,
  title,
  intro,
  children,
  className,
}: {
  id?: string;
  number: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-12 md:py-16", className)}>
      <LedgerContainer>
        <div className="border-t border-rule pt-6">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <Eyebrow>
                <span className="text-brand-strong">{number}</span>
                <span aria-hidden> — </span>
                {label}
              </Eyebrow>
            </div>
            <div className="min-w-0 md:col-span-9">
              <h2 className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.02em] sm:text-4xl md:text-5xl">
                {title}
              </h2>
              {intro && (
                <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                  {intro}
                </p>
              )}
            </div>
          </div>
          {children && <div className="mt-10 md:mt-14">{children}</div>}
        </div>
      </LedgerContainer>
    </section>
  );
}
