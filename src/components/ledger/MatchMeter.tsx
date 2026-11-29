"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect } from "react";
import { COURSE_WEIGHT, SKILLS_WEIGHT, type MatchBreakdown } from "@/lib/applicant-matching.utils";
import { LEDGER_EASE } from "@/lib/ledger";
import { cn } from "@/lib/utils";

/**
 * Two-column meter that mirrors the real rule: a 40-point course column and a
 * 60-point skills column. The number counts to the computed score.
 */
export default function MatchMeter({
  breakdown,
  className,
  compact = false,
}: {
  breakdown: MatchBreakdown;
  className?: string;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v).toString());

  useEffect(() => {
    if (reduce) {
      value.set(breakdown.score);
      return;
    }
    const controls = animate(value, breakdown.score, { duration: 0.9, ease: LEDGER_EASE });
    return () => controls.stop();
  }, [breakdown.score, reduce, value]);

  const transition = reduce ? { duration: 0 } : { duration: 0.9, ease: LEDGER_EASE };
  const courseFill = breakdown.coursePoints / COURSE_WEIGHT;
  const skillFill = Math.min(1, breakdown.skillPoints / SKILLS_WEIGHT);

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-end justify-between gap-4">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
          Match score
        </p>
        <p
          className={cn(
            "font-semibold leading-none tracking-[-0.03em] tabular-nums",
            compact ? "text-2xl" : "text-4xl sm:text-5xl"
          )}
          aria-live="polite"
        >
          <motion.span>{rounded}</motion.span>
          <span className="text-muted-foreground">%</span>
          <span className="sr-only"> match</span>
        </p>
      </div>

      <div
        className="mt-3 flex h-2.5 w-full gap-px overflow-hidden rounded-[2px] bg-border"
        role="meter"
        aria-label="Match score"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={breakdown.score}
      >
        <div className="relative h-full bg-muted" style={{ width: `${COURSE_WEIGHT}%` }}>
          <motion.div
            className="absolute inset-0 origin-left bg-foreground"
            initial={false}
            animate={{ scaleX: courseFill }}
            transition={transition}
          />
        </div>
        <div className="relative h-full flex-1 bg-muted">
          <motion.div
            className="absolute inset-0 origin-left bg-brand"
            initial={false}
            animate={{ scaleX: skillFill }}
            transition={transition}
          />
        </div>
      </div>

      <dl className="mt-2 grid grid-cols-[40fr_60fr] gap-px font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted-foreground">
        <div className="flex flex-wrap gap-x-1.5">
          <dt>Course</dt>
          <dd className="tabular-nums text-foreground">
            {breakdown.coursePoints}/{COURSE_WEIGHT}
          </dd>
        </div>
        <div className="flex flex-wrap gap-x-1.5 pl-2">
          <dt>Skills</dt>
          <dd className="tabular-nums text-foreground">
            {Math.round(breakdown.skillPoints)}/{SKILLS_WEIGHT}
          </dd>
        </div>
      </dl>
    </div>
  );
}
