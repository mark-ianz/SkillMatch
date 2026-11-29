import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TextLogo from "./TextLogo";
import LogoOnly from "./LogoOnly";

const linkClass =
  "rounded-sm text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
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

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="SkillMatch home"
              className="inline-flex items-center gap-2 rounded-md transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <LogoOnly className="h-8 w-8" />
              <TextLogo className="text-2xl text-foreground" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The OJT board for Quezon City University students and the
              companies that host them.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="md:col-span-2">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                {col.title}
              </p>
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

          <div className="md:col-span-3">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="mailto:skillmatch.qcu@gmail.com" className={`${linkClass} break-all`}>
                  skillmatch.qcu@gmail.com
                </a>
              </li>
              <li className="text-muted-foreground">
                Quezon City University, 673 Quirino Highway, San Bartolome,
                Novaliches, Quezon City
              </li>
              <li>
                <a
                  href="https://qcu.edu.ph/contact-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1`}
                >
                  QCU contact directory
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} SkillMatch</p>
          <p>A student project for Quezon City University.</p>
        </div>
      </div>
    </footer>
  );
}
