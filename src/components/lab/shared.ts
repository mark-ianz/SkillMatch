import { scoreMatch, type MatchBreakdown } from "@/lib/applicant-matching.utils";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";
import { STUDENT_DEMO_JOB, STUDENT_DEMO_PROFILE } from "@/components/ledger/demo-data";

/** Strong ease-out / in-out from the motion guidelines (GSAP + CSS forms). */
export const EASE_OUT_CSS = "cubic-bezier(0.23, 1, 0.32, 1)";
export const EASE_IN_OUT_CSS = "cubic-bezier(0.77, 0, 0.175, 1)";

/** Skill names that actually appear in the app's example postings. */
export const MARQUEE_SKILLS = [
  "React",
  "TypeScript",
  "SQL",
  "Excel",
  "Python",
  "Power BI",
  "Communication",
  "Teamwork",
  "Canva",
  "Copywriting",
  "Networking",
  "Problem Solving",
  "Git",
  "Figma",
];

export type MatchToken = {
  id: string;
  label: string;
  kind: "course" | "skill";
  /** Whether the job lists it (decides if it scores). */
  counts: boolean;
};

const job = STUDENT_DEMO_JOB;
const profile = STUDENT_DEMO_PROFILE;
const required = [...job.technical_skills, ...job.soft_skills].map((s) => s.toLowerCase());

/** The order tokens land in: course first, then each skill. */
export const MATCH_TOKENS: MatchToken[] = [
  { id: "course", label: "BSIT", kind: "course", counts: true },
  ...profile.skills.map((s) => ({
    id: s.toLowerCase(),
    label: s,
    kind: "skill" as const,
    counts: required.some((r) => r.includes(s.toLowerCase()) || s.toLowerCase().includes(r)),
  })),
];

/**
 * Score after `n` tokens have landed, computed with the app's real rule
 * (scoreMatch: course 40 + share of required skills 60).
 */
export function breakdownAfter(n: number): MatchBreakdown {
  const landed = MATCH_TOKENS.slice(0, n);
  const hasCourse = landed.some((t) => t.kind === "course");
  const skills = landed.filter((t) => t.kind === "skill").map((t) => t.label);
  return scoreMatch(
    { course: hasCourse ? profile.course : null, skills: skills.join(", ") },
    job
  );
}

export const STEP_SCORES = MATCH_TOKENS.map((_, i) => breakdownAfter(i + 1).score);

export const DEMO_JOB = job;

/** Tracker stages in pipeline order, with the app's own labels and icons. */
export const TRACKER_STAGES = [8, 13, 14, 9, 10, 11].map((id) => ({
  id,
  ...APPLICATION_STATUS_CONFIG[id],
}));
