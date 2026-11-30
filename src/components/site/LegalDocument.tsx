import type { ReactNode } from "react";
import Link from "next/link";
import Section, { Container } from "./Section";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

const textLink =
  "rounded-sm font-semibold underline decoration-current/40 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Terms / Privacy layout (direction A): an ink title block, then numbered
 * sections with a sticky contents list. Body text follows the theme.
 */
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
    <main id="top">
      <Section tone="ink" className="pb-[8vh] pt-[10vh]">
        <p className="type-eyebrow text-bone/75">{eyebrow}</p>
        <h1 className="type-display-md mt-6 max-w-[14ch] text-balance">
          {title} <span className="text-signal">{emphasis}</span>
        </h1>
        <div className="mt-8 grid gap-6 border-t border-bone/20 pt-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div className="max-w-xl text-pretty text-lg leading-snug text-bone/85">{summary}</div>
          <p className="type-eyebrow text-bone/75">Last updated · {updated}</p>
        </div>
      </Section>

      <Container className="py-[8vh]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Contents">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="type-eyebrow text-muted-foreground">Contents</p>
              <ol className="mt-4 grid gap-1 border-t-2 border-foreground pt-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group flex gap-3 rounded-sm py-1 text-foreground/80 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="font-mono text-xs tabular-nums text-brand-strong">{String(i + 1).padStart(2, "0")}</span>
                      <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 group-hover:decoration-current">
                        {s.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className="grid scroll-mt-[calc(var(--header-h)+1.5rem)] gap-x-6 border-t-2 border-foreground py-8 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_minmax(0,1fr)]"
              >
                <span aria-hidden className="type-display-sm text-brand-strong tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="type-title mt-2 sm:mt-1">{s.title}</h2>
                  <div className="legal-prose mt-4 max-w-2xl space-y-4 text-base leading-relaxed text-foreground/85">{s.body}</div>
                </div>
              </section>
            ))}
            <p className="mt-4 border-t-2 border-foreground pt-6 text-base">
              Questions about this page?{" "}
              <Link href="/contact" className={textLink}>
                Contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}
