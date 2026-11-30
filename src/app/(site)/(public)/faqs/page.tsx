import type { Metadata } from "next";
import { FAQsClient, type FAQCategory } from "@/components/page_specific/faqs/FAQsClient";
import LedgerButton from "@/components/ledger/LedgerButton";
import MatchMeter from "@/components/ledger/MatchMeter";
import StatusLedger from "@/components/ledger/StatusLedger";
import { scoreMatch } from "@/lib/applicant-matching.utils";
import { DEMO_APPLICANTS, DEMO_DATA_JOB } from "@/components/ledger/demo-fixtures";
import { Em, Eyebrow, LedgerContainer } from "@/components/ledger/LedgerSection";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers about SkillMatch for QCU students and partner companies: signing up, resumes, match scores, applications, company approval and interviews.",
  openGraph: {
    title: "SkillMatch FAQs",
    description:
      "How sign-up, match scores, applications and company approval work on SkillMatch.",
  },
};

const exampleApplicant = DEMO_APPLICANTS.find((a) => a.application_id === "a_c") ?? DEMO_APPLICANTS[0];
const breakdown = scoreMatch(exampleApplicant, DEMO_DATA_JOB);

const faqCategories: FAQCategory[] = [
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

export default function FAQsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((category) =>
      category.questions.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      }))
    ),
  };

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="pb-10 pt-14 md:pb-16 md:pt-24">
        <LedgerContainer>
          <Eyebrow>FAQs</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-balance text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl">
            Questions, <Em>answered</Em> briefly.
          </h1>
        </LedgerContainer>
      </section>

      <LedgerContainer>
        <div className="mb-16 grid gap-4 md:grid-cols-12">
          <div className="rounded-lg border border-border bg-card p-5 sm:p-6 md:col-span-5">
            <MatchMeter breakdown={breakdown} />
            <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
              How a score adds up · Example
            </p>
          </div>
          <div className="min-w-0 md:col-span-7">
            <StatusLedger highlight={13} compact />
            <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
              The stages an application moves through
            </p>
          </div>
        </div>
        <FAQsClient faqCategories={faqCategories} />

        <div className="my-20 flex flex-col gap-6 border-t border-rule pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-2xl font-semibold tracking-[-0.02em]">Still stuck?</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <LedgerButton href="/contact" variant="ink" arrow>
              Send us a message
            </LedgerButton>
            <LedgerButton href="/privacy-policy" variant="link">
              Privacy Policy
            </LedgerButton>
            <LedgerButton href="/terms-of-service" variant="link">
              Terms
            </LedgerButton>
          </div>
        </div>
      </LedgerContainer>
    </main>
  );
}
