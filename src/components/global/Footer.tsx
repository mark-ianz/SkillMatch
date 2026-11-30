import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LogoMark from "./brand/LogoMark";
import ThemeToggle from "@/components/ledger/ThemeToggle";

export const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "SkillMatch",
    links: [
      { label: "For students", href: "/" },
      { label: "For companies", href: "/company" },
      { label: "About", href: "/about" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

const linkClass =
  "rounded-sm text-bone/80 underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-bone hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal";

/**
 * Site footer (direction A): a fixed ink block in both themes, link columns,
 * contact details and the oversized wordmark. `data-wordmark` lets a page
 * animate the wordmark on scroll; it is static by default.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-theme="dark" className="bg-ink text-bone">
      <div className="mx-auto grid max-w-[1400px] gap-10 border-t border-bone/15 px-4 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Link href="/" aria-label="SkillMatch home" className="inline-flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
            <LogoMark className="size-8" />
            <span className="font-display text-xl font-extrabold uppercase tracking-[-0.02em] [font-variation-settings:'wdth'_75]">
              Skill<span className="text-signal">Match</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-bone/75">
            The OJT board for Quezon City University students and the companies that host them.
          </p>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-bone/70">{col.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-bone/70">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href="mailto:skillmatch.qcu@gmail.com" className={`${linkClass} break-all`}>
                skillmatch.qcu@gmail.com
              </a>
            </li>
            <li className="text-bone/75">Quezon City University, 673 Quirino Highway, San Bartolome, Novaliches, Quezon City</li>
            <li>
              <a href="https://qcu.edu.ph/contact-us/" target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-1`}>
                QCU contact directory <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="overflow-hidden" aria-hidden>
        <p
          data-wordmark
          className="whitespace-nowrap pt-[0.04em] text-center font-display text-[clamp(4rem,19vw,19rem)] font-extrabold uppercase leading-none tracking-[-0.045em] text-signal [font-variation-settings:'wdth'_70]"
        >
          SKILLMATCH
        </p>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-2 px-4 py-6 text-xs text-bone/70 sm:px-8">
        <div className="flex items-center gap-3">
          <p>© {year} SkillMatch</p>
          <ThemeToggle className="size-8 border-bone/30" />
        </div>
        <p>A student project for Quezon City University.</p>
      </div>
    </footer>
  );
}
