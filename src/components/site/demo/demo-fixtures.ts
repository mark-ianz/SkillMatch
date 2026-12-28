/**
 * Typed example data for the public-page mockups. These feed the app's real
 * components, so the shapes are the API's own types. Nothing here is a real
 * company, student or posting; mockups that show it are labelled "Example".
 *
 * Only `import type` is used so this file can also be loaded by plain Node
 * (type stripping) to produce API mocks for local visual checks.
 */
import type { JobPost } from "@/types/job_post.types";
import type {
  ApplicationWithJobDetails,
  ApplicationWithUserDetails,
  JobPostWithApplicationStatus,
} from "@/types/application.types";
import type { Notification } from "@/types/notification.types";
import type { CompanyPost } from "@/types/company_post.types";
import type { Company, CompanyProfile } from "@/types/company.types";
import type { Status } from "@/types/status.types";

const DAY = 86_400_000;
// Anchor to the current hour so values are stable within a page load.
const NOW = Math.floor(Date.now() / 3_600_000) * 3_600_000;
const iso = (offsetDays: number) => new Date(NOW + offsetDays * DAY).toISOString();

const BSIT = "Bachelor of Science in Information Technology";
const BSCS = "Bachelor of Science in Computer Science";
const BSIS = "Bachelor of Science in Information Systems";
const BSENTREP = "Bachelor of Science in Entrepreneurship";

const job = (j: Partial<JobPost> & Pick<JobPost, "job_post_id" | "job_title" | "company_name">): JobPost => ({
  company_id: "cmp_demo",
  work_arrangement: "Hybrid",
  job_categories: ["Information Technology"],
  job_overview:
    "Work with a small team on internal tools. You'll pair with a mentor, ship small features and present a demo at the end of your OJT.",
  available_positions: 2,
  courses_required: [BSIT, BSCS],
  job_post_status_id: 1,
  job_responsibilities: ["Build UI components", "Fix reported bugs", "Write short docs"],
  technical_skills: ["React", "TypeScript"],
  soft_skills: ["Communication"],
  street_name: "Quirino Highway",
  city_municipality: "Quezon City",
  barangay: "San Bartolome",
  postal_code: "1116",
  created_at: iso(-2),
  updated_at: iso(-2),
  ...j,
});

export const DEMO_JOBS: JobPost[] = [
  job({
    job_post_id: "job_frontend",
    job_title: "Front-end Developer Intern",
    company_name: "Example Studio",
    technical_skills: ["React", "TypeScript", "SQL", "Git"],
    skill_match_count: 3,
    course_matched: true,
    job_categories: ["Web Development"],
  }),
  job({
    job_post_id: "job_data",
    job_title: "Data Analyst Intern",
    company_name: "Example Analytics",
    work_arrangement: "On-site",
    available_positions: 3,
    courses_required: [BSIS, BSIT],
    technical_skills: ["SQL", "Excel", "Python", "Power BI"],
    soft_skills: ["Communication", "Teamwork"],
    skill_match_count: 1,
    course_matched: true,
    job_categories: ["Data & Analytics"],
    barangay: "Novaliches Proper",
    created_at: iso(-5),
  }),
  job({
    job_post_id: "job_support",
    job_title: "IT Support Intern",
    company_name: "Example Logistics",
    work_arrangement: "On-site",
    available_positions: 1,
    technical_skills: ["Networking", "Windows"],
    soft_skills: ["Problem Solving"],
    skill_match_count: 0,
    course_matched: true,
    job_categories: ["IT Support"],
    barangay: "Batasan Hills",
    created_at: iso(-8),
  }),
  job({
    job_post_id: "job_marketing",
    job_title: "Marketing Assistant Intern",
    company_name: "Example Retail",
    work_arrangement: "Remote",
    courses_required: [BSENTREP],
    technical_skills: ["Canva", "Copywriting"],
    soft_skills: ["Creativity"],
    job_categories: ["Marketing"],
    barangay: "Commonwealth",
    created_at: iso(-1),
  }),
];

const appBase = {
  user_id: 101,
  required_hours: 486,
  preferred_schedule: "Monday,Wednesday,Friday",
  resume_path: null,
} as const;

export const DEMO_APPLICATIONS: ApplicationWithJobDetails[] = [
  {
    ...appBase,
    application_id: "app_1",
    job_post_id: "job_frontend",
    application_status_id: 9,
    company_status_id: 9,
    applied_date: iso(-9),
    last_update: iso(-1),
    interview_date: iso(3),
    interview_type: "virtual",
    interview_link: "https://meet.google.com/example-link",
    interview_notes: "30 minutes. Bring a project you're proud of.",
    created_at: iso(-9),
    updated_at: iso(-1),
    job_title: "Front-end Developer Intern",
    company_name: "Example Studio",
    work_arrangement: "Hybrid",
    city_municipality: "Quezon City",
    barangay: "San Bartolome",
  },
  {
    ...appBase,
    application_id: "app_2",
    job_post_id: "job_data",
    application_status_id: 8,
    company_status_id: 13,
    applied_date: iso(-4),
    last_update: iso(-2),
    created_at: iso(-4),
    updated_at: iso(-2),
    job_title: "Data Analyst Intern",
    company_name: "Example Analytics",
    work_arrangement: "On-site",
    city_municipality: "Quezon City",
    barangay: "Novaliches Proper",
  },
  {
    ...appBase,
    application_id: "app_3",
    job_post_id: "job_support",
    application_status_id: 8,
    company_status_id: 8,
    applied_date: iso(-1),
    last_update: iso(-1),
    created_at: iso(-1),
    updated_at: iso(-1),
    job_title: "IT Support Intern",
    company_name: "Example Logistics",
    work_arrangement: "On-site",
    city_municipality: "Quezon City",
    barangay: "Batasan Hills",
  },
];

const applicant = (
  a: Pick<ApplicationWithUserDetails, "application_id" | "first_name" | "last_name" | "course" | "skills"> &
    Partial<ApplicationWithUserDetails>
): ApplicationWithUserDetails => ({
  user_id: 200,
  job_post_id: "job_data",
  application_status_id: 8,
  company_status_id: 8,
  applied_date: iso(-3),
  last_update: iso(-3),
  required_hours: 486,
  preferred_schedule: "Monday,Tuesday,Thursday",
  created_at: iso(-3),
  updated_at: iso(-3),
  user_name: `${a.first_name} ${a.last_name}`,
  user_email: "student@example.edu",
  year_level: "4th Year",
  ...a,
});

/** Applicants on the Data Analyst post (course stored as abbreviation, like applicant_profile.course) (scores via calculateMatchPercentage: 90/60/40/30). */
export const DEMO_APPLICANTS: ApplicationWithUserDetails[] = [
  applicant({ application_id: "a_b", first_name: "Student", last_name: "B", course: "BSCS", skills: "Python, SQL, Teamwork, Excel", applied_date: iso(-1) }),
  applicant({ application_id: "a_d", first_name: "Student", last_name: "D", course: "BSA", skills: "Excel, Power BI, Teamwork", applied_date: iso(-2) }),
  applicant({
    application_id: "a_a",
    first_name: "Student",
    last_name: "A",
    course: "BSIS",
    skills: "SQL, Excel, Python, Power BI, Communication",
    company_status_id: 9,
    application_status_id: 9,
    interview_date: iso(2),
    interview_type: "virtual",
    interview_link: "https://meet.google.com/example-link",
    applied_date: iso(-4),
  }),
  applicant({ application_id: "a_c", first_name: "Student", last_name: "C", course: "BSIT", skills: "Excel, Communication", company_status_id: 13, applied_date: iso(-5) }),
];

export const DEMO_DATA_JOB: JobPost = DEMO_JOBS[1];

export const DEMO_COMPANY_JOB_STATS: JobPostWithApplicationStatus[] = [
  {
    job_post_id: "job_data",
    job_title: "Data Analyst Intern",
    work_arrangement: "On-site",
    available_positions: 3,
    job_post_status_id: 1,
    created_at: iso(-6),
    updated_at: iso(-1),
    total_applications: 4,
    new_applications: 2,
    shortlisted: 1,
    on_hold: 0,
    interview_scheduled: 1,
    selected: 0,
    offer_accepted: 0,
    offer_declined: 0,
    rejected: 0,
  },
  {
    job_post_id: "job_frontend",
    job_title: "Front-end Developer Intern",
    work_arrangement: "Hybrid",
    available_positions: 2,
    job_post_status_id: 2,
    created_at: iso(-1),
    updated_at: iso(-1),
    total_applications: 0,
    new_applications: 0,
    shortlisted: 0,
    on_hold: 0,
    interview_scheduled: 0,
    selected: 0,
    offer_accepted: 0,
    offer_declined: 0,
    rejected: 0,
  },
];

const note = (n: Pick<Notification, "notification_id" | "type" | "title" | "message"> & Partial<Notification>): Notification => ({
  user_id: 101,
  is_read: false,
  created_at: iso(-0.05),
  updated_at: iso(-0.05),
  ...n,
});

export const DEMO_NOTIFICATIONS: Notification[] = [
  note({
    notification_id: "n1",
    type: "interview_scheduled",
    title: "Interview Scheduled",
    message: "Example Studio scheduled a virtual interview for Front-end Developer Intern.",
    application_id: "app_1",
  }),
  note({
    notification_id: "n2",
    type: "application_status_update",
    title: "Application Update",
    message: "Your application for Data Analyst Intern was shortlisted.",
    application_id: "app_2",
    created_at: iso(-0.4),
  }),
  note({
    notification_id: "n3",
    type: "offer_sent",
    title: "You've been selected",
    message: "Example Retail selected you for Marketing Assistant Intern. Respond before the deadline.",
    is_read: true,
    created_at: iso(-2),
  }),
];

export const DEMO_COMPANY_NOTIFICATIONS: Notification[] = [
  note({
    notification_id: "c1",
    company_id: "cmp_demo",
    user_id: null,
    type: "application_received",
    title: "New Application Received",
    message: "A student applied for Data Analyst Intern",
    job_post_id: "job_data",
  }),
  note({
    notification_id: "c2",
    company_id: "cmp_demo",
    user_id: null,
    type: "offer_response",
    title: "Offer Accepted!",
    message: "Student A has accepted your offer for Data Analyst Intern",
    is_read: true,
    created_at: iso(-1),
  }),
];

export const DEMO_COMPANY: CompanyProfile = {
  company_id: "cmp_demo",
  company_name: "Example Analytics",
  company_email: "hr@example.com",
  description:
    "A small analytics team that helps local businesses read their sales data. We host OJT students every semester.",
  industry: ["Information Technology", "Data & Analytics"],
  city_municipality: "Quezon City",
  barangay: "Novaliches Proper",
  telephone_number: "",
  phone_number: "",
  website: "https://example.com",
  facebook_page: "",
  instagram_page: "",
  twitter_page: "",
  date_founded: "2019-06-01",
  company_image: null,
  created_at: iso(-200),
};

export const DEMO_POSTS: CompanyPost[] = [
  {
    post_id: "post_1",
    company_id: "cmp_demo",
    company_name: "Example Analytics",
    title: "Our OJT intake for next semester is open",
    content:
      "We're taking three data interns this term. Expect real dashboards, weekly reviews and a mentor who answers questions. Apply through our Data Analyst Intern post.",
    created_at: iso(-1),
  },
];

/** Reaction counts for DEMO_POSTS, shaped like GET /api/feed/company-posts/:id/reactions. */
export const DEMO_REACTIONS: Record<string, { counts: Record<string, number>; totalReactions: number; userReaction: null }> = {
  post_1: { counts: { like: 12, interested: 7, insightful: 3 }, totalReactions: 22, userReaction: null },
};

const docs = {
  mou_path: "",
  loi_path: "",
  cp_path: "",
  business_permit_path: "",
  mayor_permit_path: "",
  dti_permit_path: "",
  bir_cert_of_registration_path: "",
};

/** Admin companies table rows (pending registrations first). */
export const DEMO_ADMIN_COMPANIES: (Company & Status)[] = [
  { ...DEMO_COMPANY, ...docs, status_id: 2, status: "pending" },
  {
    ...DEMO_COMPANY,
    ...docs,
    company_id: "cmp_studio",
    company_name: "Example Studio",
    company_email: "jobs@example.org",
    industry: ["Software Development"],
    status_id: 1,
    status: "active",
    created_at: iso(-40),
  },
  {
    ...DEMO_COMPANY,
    ...docs,
    company_id: "cmp_retail",
    company_name: "Example Retail",
    company_email: "people@example.net",
    industry: ["Retail", "Marketing"],
    status_id: 1,
    status: "active",
    created_at: iso(-90),
  },
];
