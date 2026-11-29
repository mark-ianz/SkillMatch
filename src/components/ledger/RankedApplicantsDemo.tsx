"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import JobCategories from "@/components/page_specific/explore/job-postings/sub-components/JobCategories";
import Location from "@/components/page_specific/explore/job-postings/sub-components/Location";
import { scoreMatch } from "@/lib/applicant-matching.utils";
import { LEDGER_EASE } from "@/lib/ledger";
import { cn } from "@/lib/utils";
import { COMPANY_DEMO_APPLICANTS, COMPANY_DEMO_JOB, COURSE_ABBR } from "./demo-data";

type SortKey = "received" | "match";

const job = COMPANY_DEMO_JOB;
const requiredCount = job.technical_skills.length + job.soft_skills.length;

/**
 * Company hero demo: applicants arrive on a post, then re-rank by the same
 * course 40% / skills 60% score used on the company's applicant list.
 */
export default function RankedApplicantsDemo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [arrived, setArrived] = useState(0);
  const [sort, setSort] = useState<SortKey>("received");
  // Manual sort choice stops the auto re-rank.
  const touched = useRef(false);

  const scored = useMemo(
    () =>
      COMPANY_DEMO_APPLICANTS.map((a) => ({
        ...a,
        breakdown: scoreMatch({ course: a.course, skills: a.skills }, job),
      })),
    []
  );

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setArrived(scored.length);
      if (!touched.current) setSort("match");
      return;
    }
    const timers: number[] = scored.map((_, i) =>
      window.setTimeout(() => setArrived(i + 1), 350 + i * 380)
    );
    timers.push(
      window.setTimeout(() => {
        if (!touched.current) setSort("match");
      }, 350 + scored.length * 380 + 500)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inView, reduce, scored]);

  const visible = scored.slice(0, arrived);
  const rows =
    sort === "match"
      ? [...visible].sort((a, b) => b.breakdown.score - a.breakdown.score)
      : visible;

  const chooseSort = (key: SortKey) => {
    touched.current = true;
    setSort(key);
  };

  const transition = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 320, damping: 32 };

  return (
    <div ref={ref} className="rounded-lg border border-border bg-card p-4 sm:p-6">
      {/* The post */}
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary" className="text-xs font-medium">
          {job.available_positions} slots
        </Badge>
        <JobCategories job_categories={job.job_categories} />
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug">{job.job_title}</h3>
      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span>{job.work_arrangement}</span>
        <Location barangay={job.barangay} city_municipality={job.city_municipality} />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        <span className="text-foreground">Requires:</span>{" "}
        {[...job.technical_skills, ...job.soft_skills].join(", ")}
      </p>

      {/* Applicants */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
          Applicants · {arrived}
        </p>
        <div
          role="radiogroup"
          aria-label="Sort applicants"
          className="inline-flex rounded-md border border-border p-0.5 text-xs"
        >
          {(["received", "match"] as const).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={sort === key}
              onClick={() => chooseSort(key)}
              className={cn(
                "rounded-[4px] px-2.5 py-1 font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                sort === key
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {key === "received" ? "Newest" : "Best match"}
            </button>
          ))}
        </div>
      </div>

      <ol className="mt-3 min-h-[17rem] divide-y divide-border sm:min-h-[15.5rem]">
        <AnimatePresence initial={false}>
          {rows.map((a, i) => (
            <motion.li
              key={a.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { ...transition, opacity: { duration: 0.3, ease: LEDGER_EASE } }}
              className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-x-3 py-3"
            >
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {a.label}{" "}
                  <span className="font-normal text-muted-foreground">
                    · {COURSE_ABBR[a.course]}
                  </span>
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1.5 w-full max-w-40 overflow-hidden rounded-[2px] bg-muted">
                    <motion.div
                      className={cn(
                        "h-full origin-left",
                        a.breakdown.score >= 70 ? "bg-brand" : "bg-foreground/70"
                      )}
                      initial={reduce ? false : { scaleX: 0 }}
                      animate={{ scaleX: a.breakdown.score / 100 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.8, ease: LEDGER_EASE }}
                    />
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {a.breakdown.matchedSkills.length}/{requiredCount} skills
                    {a.breakdown.courseMatched ? " · course" : ""}
                  </span>
                </div>
              </div>
              <span className="text-xl font-semibold tabular-nums tracking-[-0.02em]">
                {a.breakdown.score}
                <span className="text-sm text-muted-foreground">%</span>
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <p className="mt-3 border-t border-border pt-4 text-xs text-muted-foreground">
        Example data. Score = course match (40) + share of required skills (60).
      </p>
    </div>
  );
}
