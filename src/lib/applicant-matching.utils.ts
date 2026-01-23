import { ApplicationWithUserDetails } from "@/types/application.types";
import { JobPost } from "@/types/job_post.types";
import { StatusCategory } from "@/const/applicationStatusConfig";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";

/**
 * Calculate match percentage for an applicant based on course and skills
 * @param applicant - The applicant details
 * @param jobPost - The job post requirements
 * @returns Match percentage (0-100)
 */
export const calculateMatchPercentage = (
  applicant: ApplicationWithUserDetails,
  jobPost: JobPost
): number => {
  let totalPoints = 0;
  let earnedPoints = 0;

  // Course matching (40% weight)
  const courseWeight = 40;
  totalPoints += courseWeight;
  if (applicant.course && jobPost.courses_required.includes(applicant.course)) {
    earnedPoints += courseWeight;
  }

  // Skills matching (60% weight)
  const skillsWeight = 60;
  totalPoints += skillsWeight;

  if (
    applicant.skills &&
    (jobPost.technical_skills.length > 0 || jobPost.soft_skills.length > 0)
  ) {
    const applicantSkills = applicant.skills
      .split(",")
      .map((s) => s.trim().toLowerCase());
    const requiredSkills = [
      ...jobPost.technical_skills,
      ...jobPost.soft_skills,
    ].map((s) => s.toLowerCase());

    if (requiredSkills.length > 0) {
      const matchedSkills = applicantSkills.filter((skill) =>
        requiredSkills.some(
          (reqSkill) => reqSkill.includes(skill) || skill.includes(reqSkill)
        )
      );
      const skillMatchRate = matchedSkills.length / requiredSkills.length;
      earnedPoints += skillsWeight * skillMatchRate;
    }
  }

  return Math.round((earnedPoints / totalPoints) * 100);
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
