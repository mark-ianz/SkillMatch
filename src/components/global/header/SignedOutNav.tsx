"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLink =
  "rounded-sm px-1 py-2 text-sm font-medium text-bone underline decoration-transparent underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone";

const pill =
  "inline-flex shrink-0 items-center whitespace-nowrap rounded-pill bg-signal px-4 py-2 text-sm font-semibold text-ink transition-transform duration-[var(--dur-press)] ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

/** The side of the site we're on decides the two links and the call to action. */
function useSide() {
  const isCompany = usePathname()?.startsWith("/company") ?? false;
  return isCompany
    ? {
        type: "company",
        links: [
          { href: "/", label: "For students" },
          { href: "/company#how-it-works", label: "How it works" },
        ],
        cta: "Register company",
        ctaShort: "Register",
      }
    : {
        type: "applicant",
        links: [
          { href: "/explore/job-postings", label: "Explore jobs" },
          { href: "/company", label: "For companies" },
        ],
        cta: "Create account",
        ctaShort: "Sign up",
      };
}

/** Signed-out header, desktop: two links, Sign in, one pill. */
export function SignedOutDesktop() {
  const side = useSide();
  return (
    <div className="flex items-center gap-7">
      <nav aria-label="Main" className="flex items-center gap-6">
        {side.links.map((l) => (
          <Link key={l.href} href={l.href} className={navLink}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <Link href={`/signin?type=${side.type}`} className={navLink}>
          Sign in
        </Link>
        <Link href={`/signup?type=${side.type}`} className={pill}>
          {side.cta}
        </Link>
      </div>
    </div>
  );
}

/** Signed-out header, mobile: just the pill (the menu holds the rest). */
export function SignedOutMobileCta({ className }: { className?: string }) {
  const side = useSide();
  return (
    <Link href={`/signup?type=${side.type}`} className={cn(pill, "px-3.5", className)}>
      {side.ctaShort}
    </Link>
  );
}
