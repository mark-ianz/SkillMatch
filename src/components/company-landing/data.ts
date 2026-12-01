import { BarChart3, Database, FileSpreadsheet, GraduationCap, MessagesSquare, Users, type LucideIcon } from "lucide-react";
import { DEMO_APPLICANTS, DEMO_DATA_JOB } from "@/components/site/demo/demo-fixtures";
import { calculateMatchPercentage, scoreMatch } from "@/lib/applicant-matching.utils";
import type { KeyTone } from "@/components/site/Keycap";
import type { BrandKey } from "@/components/site/brand-marks";
import type { ApplicationWithUserDetails } from "@/types/application.types";

/** The example post: Data Analyst Intern (same post as the other company demos). */
export const POST = DEMO_DATA_JOB;

export type ReqKey = {
  id: string;
  label: string;
  tone: KeyTone;
  face: { icon: LucideIcon } | { brand: BrandKey };
};

/** The post's requirements as keys: the course first, then each required skill (lowercase id = scoreMatch's form). */
export const REQUIREMENTS: ReqKey[] = [
  { id: "course", label: "BSIS / BSIT", tone: "bone", face: { icon: GraduationCap } },
  { id: "sql", label: "SQL", tone: "signal", face: { icon: Database } },
  { id: "excel", label: "Excel", tone: "butter", face: { icon: FileSpreadsheet } },
  { id: "python", label: "Python", tone: "cobalt", face: { brand: "python" } },
  { id: "power bi", label: "Power BI", tone: "butter", face: { icon: BarChart3 } },
  { id: "communication", label: "Communication", tone: "cobalt", face: { icon: MessagesSquare } },
  { id: "teamwork", label: "Teamwork", tone: "bone", face: { icon: Users } },
];

export type Candidate = {
  applicant: ApplicationWithUserDetails;
  initials: string;
  /** The applicant's keys in profile order: course first, then skills. */
  keys: { id: string; req: ReqKey | null; label: string; hit: boolean }[];
  score: number;
  rank: number;
};

const reqById = new Map(REQUIREMENTS.map((r) => [r.id, r]));

/** Applicants in the order they applied (newest first), scored with the app's real rule. */
export const CANDIDATES: Candidate[] = (() => {
  const list = DEMO_APPLICANTS.map((a) => {
    const b = scoreMatch(a, POST);
    const skills = (a.skills ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    const keys = [
      { id: "course", req: reqById.get("course") ?? null, label: a.course ?? "Course", hit: b.courseMatched },
      ...skills.map((s) => {
        const id = s.toLowerCase();
        return { id, req: reqById.get(id) ?? null, label: s, hit: b.matchedSkills.includes(id) };
      }),
    ];
    return {
      applicant: a,
      initials: a.user_name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase(),
      keys,
      score: calculateMatchPercentage(a, POST),
      rank: 0,
    };
  });
  const order = [...list].sort((x, y) => y.score - x.score);
  order.forEach((c, i) => (c.rank = i));
  return list;
})();
