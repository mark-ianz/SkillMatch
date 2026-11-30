import type { FAQCategory } from "@/components/page_specific/faqs/FAQsClient";

/** Anchor id for a category section on /faqs. */
export const categoryId = (name: string) =>
  "faq-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** FAQ content shared by /faqs and the landing-page teaser. */
export const faqCategories: FAQCategory[] = [
  {
    category: "Getting started",
    questions: [
      {
        id: "what-is-skillmatch",
        question: "What is SkillMatch?",
        answer:
          "An OJT and internship board for Quezon City University students. QCU-partnered companies post openings; students apply and follow each application through to an offer.",
      },
      {
        id: "who-can-use-skillmatch",
        question: "Who can sign up?",
        answer:
          "Students whose email is on QCU's student records, and companies that are partnered with QCU and approved by a SkillMatch admin.",
      },
      {
        id: "how-to-create-account",
        question: "How do I create a student account?",
        answer:
          "Choose Create account, then sign up with Google or with email and password using the email on your QCU record. You'll then complete a short onboarding: personal details, address, academic details, skills, resume and a password.",
      },
      {
        id: "is-skillmatch-free",
        question: "Does it cost anything?",
        answer: "No. SkillMatch is free for students and for companies.",
      },
    ],
  },
  {
    category: "Matching and applying",
    questions: [
      {
        id: "match-score",
        question: "How is the match score calculated?",
        answer:
          "40 points if your course is one the post lists, plus up to 60 points for the share of the post's required technical and soft skills that are on your profile. Posts also show how many of your skills matched and whether your course matched.",
      },
      {
        id: "how-to-search-ojt",
        question: "How do I find openings?",
        answer:
          "Go to Explore → Jobs. Search by keyword and filter by course, location, work arrangement (On-site, Hybrid, Remote), industry and job category.",
      },
      {
        id: "apply-multiple-companies",
        question: "Can I apply to more than one post?",
        answer: "Yes. Every application appears in your Application Tracker.",
      },
      {
        id: "application-stages",
        question: "What do the application stages mean?",
        answer:
          "Applied → Shortlisted → On Hold → Interview Scheduled → Selected. When you're selected you can accept or decline the offer. A company can also reject an application. You get a notification at each change.",
      },
      {
        id: "save-jobs-later",
        question: "Can I save a post for later?",
        answer: "Yes. Use the bookmark on a post or company. Saved items are under Saved.",
      },
    ],
  },
  {
    category: "Profile and resume",
    questions: [
      {
        id: "upload-resume",
        question: "What resume formats are accepted?",
        answer: "PDF, JPG or PNG, up to 5 MB. You can replace or delete it in Settings.",
      },
      {
        id: "update-profile",
        question: "How do I update my skills?",
        answer:
          "Open Settings from your avatar menu. Keeping skills current changes your match score on every post.",
      },
    ],
  },
  {
    category: "Account",
    questions: [
      {
        id: "forgot-password",
        question: "I forgot my password. What now?",
        answer:
          "There's no email reset link yet. If your account uses Google, sign in with Google, then set a new password in Settings. Otherwise, contact us.",
        link: { href: "/contact", label: "Contact SkillMatch" },
      },
      {
        id: "access-features",
        question: "Why can't I see some pages?",
        answer:
          "Pages depend on your role and account status. Accounts still in onboarding or awaiting approval only see a limited set of pages until they're active.",
      },
    ],
  },
  {
    category: "For companies",
    questions: [
      {
        id: "company-partnership",
        question: "How can my company join?",
        answer:
          "SkillMatch is for companies partnered with QCU. Register, then upload your MOU, letter of intent, company profile and business documents (business permit, mayor's permit, DTI and BIR registration). An admin reviews them before you can post. Not yet a partner? Contact QCU first.",
        link: { href: "https://qcu.edu.ph/contact-us/", label: "qcu.edu.ph/contact-us" },
      },
      {
        id: "company-rejected",
        question: "What if my registration is rejected?",
        answer:
          "You'll see the reason the admin gave, and you can fix the documents and resubmit.",
      },
      {
        id: "company-interviews",
        question: "How do interviews work?",
        answer:
          "From an applicant's card, schedule an interview with a date and type. Online interviews can use a Google Meet link generated in SkillMatch; in-person interviews include a location. The student is notified.",
      },
    ],
  },
];
