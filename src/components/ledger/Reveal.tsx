"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { LEDGER_EASE } from "@/lib/ledger";

/** Fade/slide-in on first scroll into view. Reduced motion: shown instantly, no movement. */
export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const Comp = as === "li" ? motion.li : as === "section" ? motion.section : motion.div;

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, ease: LEDGER_EASE, delay }}
    >
      {children}
    </Comp>
  );
}
