import type { ReactNode } from "react";
import Link from "next/link";
import { Em, Eyebrow, LedgerContainer } from "./LedgerSection";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

/** Shared layout for the Terms and Privacy pages: numbered ledger sections + contents list. */
export default function LegalDocument({
  eyebrow,
  title,
  emphasis,
  summary,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  emphasis: string;
  summary: ReactNode;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main id="top" className="pb-20 md:pb-28">
      <section className="pb-10 pt-14 md:pb-14 md:pt-24">
        <LedgerContainer>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-balance text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl">
            {title} <Em>{emphasis}</Em>
          </h1>
          <div className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {summary}
          </div>
          <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
            Last updated · {updated}
          </p>
        </LedgerContainer>
      </section>

      <LedgerContainer>
        <div className="grid gap-10 border-t border-rule pt-8 lg:grid-cols-12">
          <nav aria-label="Contents" className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <Eyebrow>Contents</Eyebrow>
              <ol className="mt-4 space-y-2 text-sm">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group flex gap-3 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="font-mono text-xs tabular-nums text-brand-strong">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 lg:col-span-9">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-24 border-b border-border py-8 first:pt-0"
              >
                <h2 className="flex gap-4 text-xl font-semibold tracking-[-0.01em] md:text-2xl">
                  <span className="pt-1.5 font-mono text-xs font-normal tabular-nums text-brand-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </h2>
                <div className="legal-prose mt-4 max-w-2xl space-y-4 text-[0.95rem] leading-relaxed text-muted-foreground md:pl-8">
                  {s.body}
                </div>
              </section>
            ))}
            <p className="mt-8 text-sm text-muted-foreground">
              Questions about this page?{" "}
              <Link
                href="/contact"
                className="rounded-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </LedgerContainer>
    </main>
  );
}
