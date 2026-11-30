"use client";

import { LayoutGroup, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import MatchedBadges from "@/components/page_specific/explore/job-postings/sub-components/MatchedBadges";
import JobCategories from "@/components/page_specific/explore/job-postings/sub-components/JobCategories";
import Location from "@/components/page_specific/explore/job-postings/sub-components/Location";
import DatePosted from "@/components/page_specific/explore/job-postings/sub-components/DatePosted";
import { scoreMatch } from "@/lib/applicant-matching.utils";
import { cn } from "@/lib/utils";
import MatchMeter from "./MatchMeter";
import { COURSE_ABBR, STUDENT_DEMO_JOB, STUDENT_DEMO_PROFILE } from "./demo-data";

const job = STUDENT_DEMO_JOB;
const profile = STUDENT_DEMO_PROFILE;
const required = [...job.technical_skills, ...job.soft_skills];

const chipBase =
  "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card";

/**
 * Hero demo: the student's skill chips slide into a real job card (built from
 * the explore page's card parts) and the meter fills to the score computed by
 * the same `scoreMatch` rule the company dashboard uses.
 * Chips are toggle buttons, so visitors can try their own combination.
 */
export default function MatchDemo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [inCard, setInCard] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const [runId, setRunId] = useState(0);
  // Chips remount when they move lists; keep keyboard focus on the moved chip.
  const chipRefs = useRef(new Map<string, HTMLButtonElement>());
  const [refocus, setRefocus] = useState<string | null>(null);
  useEffect(() => {
    if (!refocus) return;
    chipRefs.current.get(refocus)?.focus();
    setRefocus(null);
  }, [refocus, inCard]);

  // Auto-play: slide chips in one by one (instantly with reduced motion).
  useEffect(() => {
    if (!inView || touched) return;
    if (reduce) {
      setInCard(profile.skills);
      return;
    }
    setInCard([]);
    const timers = profile.skills.map((skill, i) =>
      window.setTimeout(
        () => setInCard((prev) => (prev.includes(skill) ? prev : [...prev, skill])),
        500 + i * 420
      )
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inView, reduce, touched, runId]);

  const breakdown = useMemo(
    () =>
      scoreMatch({ course: profile.course, skills: inCard.join(", ") }, job),
    [inCard]
  );
  const matched = new Set(breakdown.matchedSkills);
  const isMatch = (skill: string) => matched.has(skill.toLowerCase());
  const requirementMet = (req: string) =>
    breakdown.matchedSkills.some((s) => {
      const r = req.toLowerCase();
      return r.includes(s) || s.includes(r);
    });

  const toggle = (skill: string) => {
    setTouched(true);
    setRefocus(skill);
    setInCard((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const replay = () => {
    setTouched(false);
    setInCard([]);
    setRunId((n) => n + 1);
  };

  const layoutTransition = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 34, mass: 0.9 };

  const waiting = profile.skills.filter((s) => !inCard.includes(s));
  const landed = profile.skills.filter((s) => inCard.includes(s));

  const renderChip = (skill: string, where: "profile" | "card") => {
    const hit = where === "card" && isMatch(skill);
    return (
      <motion.button
        key={skill}
        ref={(el: HTMLButtonElement | null) => {
          if (el) chipRefs.current.set(skill, el);
          else chipRefs.current.delete(skill);
        }}
        layoutId={`chip-${skill}`}
        layout="position"
        transition={layoutTransition}
        type="button"
        onClick={() => toggle(skill)}
        aria-pressed={where === "card"}
        aria-label={
          where === "card"
            ? `${skill}${hit ? ", matches a requirement" : ", not required"}. Remove from card`
            : `${skill}. Add to card`
        }
        className={cn(
          chipBase,
          where === "profile" &&
            "border-border bg-background text-foreground hover:border-foreground",
          where === "card" &&
            hit &&
            "border-brand bg-brand text-brand-foreground hover:opacity-90",
          where === "card" &&
            !hit &&
            "border-dashed border-border bg-transparent text-muted-foreground line-through decoration-1 hover:border-foreground"
        )}
      >
        {hit && <Check className="size-3.5" aria-hidden />}
        {skill}
      </motion.button>
    );
  };

  return (
    <div ref={ref} className="relative" data-mockup>
      <LayoutGroup>
        <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
          {/* Profile row */}
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              Your profile
            </p>
            <p className="text-xs text-muted-foreground">
              {COURSE_ABBR[profile.course]} student
            </p>
          </div>
          <div className="mt-3 flex min-h-8 flex-wrap gap-2" aria-label="Skills on your profile">
            {waiting.map((s) => renderChip(s, "profile"))}
            {waiting.length === 0 && (
              <p className="text-sm text-muted-foreground">All skills are on the card.</p>
            )}
          </div>

          {/* Job card: same parts as the explore page's JobPostPreview */}
          <div
            className={cn(
              "mt-5 rounded-md border bg-background p-4 transition-colors duration-500 motion-reduce:transition-none sm:p-5",
              breakdown.score >= 70 ? "border-brand" : "border-border"
            )}
          >
            <div className="mb-4 flex flex-wrap gap-2">
              <MatchedBadges
                course_matched={breakdown.courseMatched}
                skill_match_count={breakdown.matchedSkills.length}
                className="flex-wrap"
                badgeClassName="bg-foreground text-background hover:bg-foreground/90"
              />
              <Badge variant="secondary" className="text-xs font-medium">
                {job.available_positions} slots
              </Badge>
              <JobCategories job_categories={job.job_categories} />
            </div>

            <h3 className="text-lg font-semibold leading-snug">{job.job_title}</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              {job.company_name} · {job.work_arrangement}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <Location barangay={job.barangay} city_municipality={job.city_municipality} />
              <DatePosted created_at={job.created_at} />
            </div>

            <div className="mt-5 border-t border-border pt-4">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
                Requires
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {required.map((req) => {
                  const met = requirementMet(req);
                  return (
                    <li
                      key={req}
                      className={cn(
                        "inline-flex items-center gap-1 transition-colors duration-300",
                        met ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "inline-block size-1.5 rounded-full transition-colors duration-300",
                          met ? "bg-brand" : "bg-border"
                        )}
                      />
                      {req}
                      <span className="sr-only">{met ? " (met)" : " (not met)"}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-2 text-xs text-muted-foreground">
                {COURSE_ABBR[job.courses_required[0]]} or{" "}
                {COURSE_ABBR[job.courses_required[1]]} students
              </p>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
                From your profile
              </p>
              <div className="mt-2 flex min-h-8 flex-wrap gap-2" aria-label="Skills on the job card">
                {landed.map((s) => renderChip(s, "card"))}
              </div>
            </div>
          </div>

          <MatchMeter breakdown={breakdown} className="mt-6" />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <p className="text-xs text-muted-foreground">
              Example data. Tap a skill to move it.
            </p>
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RotateCcw className="size-3.5" aria-hidden />
              Replay
            </button>
          </div>
        </div>
      </LayoutGroup>
    </div>
  );
}
