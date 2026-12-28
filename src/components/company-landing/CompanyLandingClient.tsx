"use client";

import type { ReactNode } from "react";
import { useSmoothScroll } from "@/components/site/useSmoothScroll";

/** Lenis smooth scroll for the company landing (off for reduced motion). */
export default function CompanyLandingClient({ children }: { children: ReactNode }) {
  useSmoothScroll();
  return <div className="overflow-x-clip">{children}</div>;
}
