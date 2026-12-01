import { ApplicationWithUserDetails } from "@/types/application.types";
import { JobPost } from "@/types/job_post.types";
import { StatusCategory } from "@/const/applicationStatusConfig";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";
import { getCourseByAbbr } from "@/lib/utils";

/**
 * Calculate match percentage for an applicant based on course and skills
 * @param applicant - The applicant details
 * @param jobPost - The job post requirements
 * @returns Match percentage (0-100)
 */
export const calculateMatchPercentage = (
  applicant: ApplicationWithUserDetails,
  jobPost: JobPost
): number => scoreMatch(applicant, jobPost).score;

export const COURSE_WEIGHT = 40;
export const SKILLS_WEIGHT = 60;

export type MatchProfile = {
  course?: string | null;
  /** Comma-separated skills, as stored on applicant_profile.skills */
  skills?: string | null;
};

export type MatchRequirements = Pick<
  JobPost,
  "courses_required" | "technical_skills" | "soft_skills"
>;

export type MatchBreakdown = {
  /** Rounded 0-100 score */
  score: number;
  coursePoints: number;
  skillPoints: number;
  courseMatched: boolean;
  /** Applicant skills (lowercased) that matched a requirement */
  matchedSkills: string[];
  requiredCount: number;
};

/**
 * Pure scoring rule used for applicant ranking: course match 40%, skill
 * overlap 60%. `calculateMatchPercentage` delegates here so the public demo
 * and the company dashboard share one implementation.
 */
export const scoreMatch = (
  profile: MatchProfile,
  requirements: MatchRequirements
): MatchBreakdown => {
  const totalPoints = COURSE_WEIGHT + SKILLS_WEIGHT;

  // applicant_profile.course stores the abbreviation (e.g. "BSIT") while posts
  // list full course names; resolve it the same way /api/explore does.
  const course = profile.course ? getCourseByAbbr(profile.course) ?? profile.course : null;
  const courseMatched = Boolean(
    course &&
      requirements.courses_required.some((c) => c.toLowerCase() === course.toLowerCase())
  );
  const coursePoints = courseMatched ? COURSE_WEIGHT : 0;

  const requiredSkills = [
    ...requirements.technical_skills,
    ...requirements.soft_skills,
  ].map((s) => s.toLowerCase());

  let skillPoints = 0;
  let matchedSkills: string[] = [];

  if (profile.skills && requiredSkills.length > 0) {
    const applicantSkills = profile.skills
      .split(",")
      .map((s) => s.trim().toLowerCase());

    matchedSkills = applicantSkills.filter((skill) =>
      requiredSkills.some(
        (reqSkill) => reqSkill.includes(skill) || skill.includes(reqSkill)
      )
    );
    skillPoints = SKILLS_WEIGHT * (matchedSkills.length / requiredSkills.length);
  }

  return {
    score: Math.round(((coursePoints + skillPoints) / totalPoints) * 100),
    coursePoints,
    skillPoints,
    courseMatched,
    matchedSkills,
    requiredCount: requiredSkills.length,
  };
};

/**
 * Get best matching candidates sorted by match percentage
 * @param applicants - List of all applicants
 * @param jobPost - The job post requirements
 * @param limit - Maximum number of candidates to return
 * @returns Top matching candidates with their match percentages
 */
export const getBestMatchingCandidates = (
  applicants: ApplicationWithUserDetails[],
  jobPost: JobPost,
  limit: number = 10
) => {
  const candidatesWithMatch = applicants.map((applicant) => ({
    ...applicant,
    matchPercentage: calculateMatchPercentage(applicant, jobPost),
  }));

  return candidatesWithMatch
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, limit);
};

/**
 * Organize applicants by their status categories
 * @param applicants - List of all applicants
 * @returns Object with applicants grouped by status
 */
export const organizeApplicantsByStatus = (
  applicants: ApplicationWithUserDetails[] | undefined
): Record<StatusCategory, ApplicationWithUserDetails[]> => {
  const organized: Record<StatusCategory, ApplicationWithUserDetails[]> = {
    ALL: [],
    APPLIED: [],
    SHORTLISTED: [],
    ON_HOLD: [],
    INTERVIEW_SCHEDULED: [],
    SELECTED: [],
    OFFER_ACCEPTED: [],
    OFFER_DECLINED: [],
    REJECTED: [],
  };

  if (!applicants || applicants.length === 0) return organized;

  organized.ALL = applicants;

  applicants.forEach((app) => {
    const isOfferAccepted = app.application_status_id === 11;
    const isOfferDeclined = app.application_status_id === 12;

    if (isOfferAccepted) {
      organized.OFFER_ACCEPTED.push(app);
    } else if (isOfferDeclined) {
      organized.OFFER_DECLINED.push(app);
    } else {
      const config =
        APPLICATION_STATUS_CONFIG[
          app.company_status_id as keyof typeof APPLICATION_STATUS_CONFIG
        ];
      if (config && organized[config.key as StatusCategory]) {
        organized[config.key as StatusCategory].push(app);
      }
    }
  });

  return organized;
};

/**
 * Get match percentage badge color class based on percentage
 * @param percentage - Match percentage (0-100)
 * @returns Tailwind CSS classes for badge styling
 */
export const getMatchBadgeColor = (percentage: number): string => {
  if (percentage >= 80) return "bg-green-50 text-green-700 border-green-300";
  if (percentage >= 60) return "bg-blue-50 text-blue-700 border-blue-300";
  if (percentage >= 40) return "bg-yellow-50 text-yellow-700 border-yellow-300";
  return "bg-gray-50 text-gray-700 border-gray-300";
};
