import { FileSpreadsheet, MessagesSquare, Users } from "lucide-react";
import { scoreMatch, type MatchBreakdown } from "@/lib/applicant-matching.utils";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";
import { STUDENT_DEMO_JOB } from "@/components/site/demo/demo-data";
import type { SkillBlockDef } from "@/components/site/SkillBlock";
import type { JobPost } from "@/types/job_post.types";

/**
 * The example post the profile drops into. Same post as the other demos, with
 * a second soft skill so the example lands short of 100%.
 */
export const LANDING_JOB: JobPost = {
  ...STUDENT_DEMO_JOB,
  soft_skills: ["Communication", "Problem Solving"],
};

/**
 * The example student's profile as blocks, in landing order. `compact` marks
 * the subset shown on phones. Values are what `scoreMatch` sees: the course
 * abbreviation (as applicant_profile.course stores it) and skill names.
 */
const BLOCKS: (SkillBlockDef & { compact: boolean })[] = [
  { id: "bsit", value: "BSIT", kind: "course", label: "BSIT course, plus 40", tone: "bone", face: { course: "BSIT" }, compact: true },
  { id: "react", value: "React", kind: "skill", label: "React", tone: "cobalt", face: { brand: "react" }, compact: true },
  { id: "typescript", value: "TypeScript", kind: "skill", label: "TypeScript", tone: "butter", face: { brand: "typescript" }, compact: true },
  { id: "mysql", value: "MySQL", kind: "skill", label: "MySQL", tone: "signal", face: { brand: "mysql" }, compact: true },
  { id: "git", value: "Git", kind: "skill", label: "Git", tone: "bone", face: { brand: "git" }, compact: true },
  { id: "figma", value: "Figma", kind: "skill", label: "Figma", tone: "signal", face: { brand: "figma" }, compact: false },
  { id: "python", value: "Python", kind: "skill", label: "Python", tone: "cobalt", face: { brand: "python" }, compact: false },
  { id: "excel", value: "Excel", kind: "skill", label: "Excel", tone: "butter", face: { icon: FileSpreadsheet, name: "Excel" }, wide: true, compact: false },
  { id: "teamwork", value: "Teamwork", kind: "skill", label: "Teamwork", tone: "bone", face: { icon: Users, name: "Teamwork" }, wide: true, compact: false },
  { id: "communication", value: "Communication", kind: "skill", label: "Communication", tone: "cobalt", face: { icon: MessagesSquare, name: "Communication" }, wide: true, compact: true },
];

export type ProfileBlock = SkillBlockDef & {
  /** Whether the post asks for it (so it adds to the score). */
  counts: boolean;
};

const required = [...LANDING_JOB.technical_skills, ...LANDING_JOB.soft_skills].map((s) => s.toLowerCase());

/** scoreMatch's own skill test, so `counts` can't drift from the score. */
function isRequired(skill: string) {
  const s = skill.toLowerCase();
  return required.some((r) => r.includes(s) || s.includes(r));
}

export function profileBlocks(compact: boolean): ProfileBlock[] {
  return BLOCKS.filter((b) => !compact || b.compact).map((b) => ({
    ...b,
    counts: b.kind === "course" ? scoreMatch({ course: b.value }, LANDING_JOB).courseMatched : isRequired(b.value),
  }));
}

/** Breakdown once the first `n` blocks are on the post: the app's real rule (course 40 + skills 60). */
export function breakdownAfter(blocks: ProfileBlock[], n: number): MatchBreakdown {
  const landed = blocks.slice(0, n);
  const course = landed.find((b) => b.kind === "course")?.value ?? null;
  const skills = landed.filter((b) => b.kind === "skill").map((b) => b.value);
  return scoreMatch({ course, skills: skills.join(", ") }, LANDING_JOB);
}

/** Score after each block lands (index i = after i + 1 blocks). Non-decreasing by construction. */
export function stepScores(blocks: ProfileBlock[]): number[] {
  return blocks.map((_, i) => breakdownAfter(blocks, i + 1).score);
}

/** Tracker stages in pipeline order, with the app's own labels and icons. */
export const TRACKER_STAGES = [8, 13, 14, 9, 10, 11].map((id) => ({
  id,
  ...APPLICATION_STATUS_CONFIG[id],
}));
