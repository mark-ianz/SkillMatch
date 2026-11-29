/** Routes rendered with the public "Match Ledger" look (paper/ink tokens, dark mode). */
const LEDGER_EXACT = [
  "/",
  "/company",
  "/about",
  "/faqs",
  "/contact",
  "/terms-of-service",
  "/privacy-policy",
  "/signin",
  "/signup",
];

export function isLedgerPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return LEDGER_EXACT.includes(pathname);
}

/** Shared easing for public-page motion. */
export const LEDGER_EASE = [0.22, 1, 0.36, 1] as const;
