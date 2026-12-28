import type { JobPost } from "@/types/job_post.types";

/**
 * Example data for the public landing demos. Not real postings or people —
 * every demo that renders this is labelled "Example".
 */

const BSIT = "Bachelor of Science in Information Technology";
const BSCS = "Bachelor of Science in Computer Science";
const BSIS = "Bachelor of Science in Information Systems";
const BSA = "Bachelor of Science in Accountancy";

export const COURSE_ABBR: Record<string, string> = {
  [BSIT]: "BSIT",
  [BSCS]: "BSCS",
  [BSIS]: "BSIS",
  [BSA]: "BSA",
};

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();

const baseJob: Omit<
  JobPost,
  | "job_title"
  | "courses_required"
  | "technical_skills"
  | "soft_skills"
  | "job_categories"
  | "work_arrangement"
  | "available_positions"
> = {
  job_post_id: "example",
  company_id: "example",
  job_overview: "",
  job_post_status_id: 1,
  job_responsibilities: [],
  street_name: "",
  city_municipality: "Quezon City",
  barangay: "San Bartolome",
  postal_code: "1116",
  created_at: daysAgo(2),
  updated_at: daysAgo(2),
  company_name: "Example Company",
};

/** Student landing: the job the student's skills slide into. */
export const STUDENT_DEMO_JOB: JobPost = {
  ...baseJob,
  job_title: "Front-end Developer Intern",
  work_arrangement: "Hybrid",
  available_positions: 2,
  job_categories: ["Web Development"],
  courses_required: [BSIT, BSCS],
  technical_skills: ["React", "TypeScript", "SQL", "Git"],
  soft_skills: ["Communication"],
};

export const STUDENT_DEMO_PROFILE = {
  course: BSIT,
  skills: ["React", "TypeScript", "SQL", "Figma", "Teamwork"],
};
