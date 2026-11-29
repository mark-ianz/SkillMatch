"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { isLedgerPath } from "@/lib/ledger";

/**
 * Applies the public "ledger" token scope only on public marketing/legal
 * routes, so shared layouts (e.g. /explore, /feed) keep the app styling.
 */
export default function LedgerScope({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active = isLedgerPath(pathname);
  return (
    <div className={cn(active && "ledger min-h-dvh", className)}>{children}</div>
  );
}
