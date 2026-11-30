import type { Metadata } from "next";
import LedgerButton from "@/components/ledger/LedgerButton";
import { Em, Eyebrow, LedgerContainer, LedgerSection } from "@/components/ledger/LedgerSection";
import {
  CompanyFeedMockup,
  InterviewMockup,
  JobPostMockup,
  RankedApplicantsMockup,
} from "@/components/ledger/mockup/CompanyMockups";

export const metadata: Metadata = {
  title: "For companies",
  description:
    "Post OJT openings for Quezon City University students. SkillMatch scores each applicant on course and skills, and lets you shortlist and schedule Google Meet interviews.",
  openGraph: {
    title: "SkillMatch for companies — host QCU interns",
    description:
      "Post OJT openings, see applicants ranked by course and skill fit, and schedule interviews in one place.",
  },
};

export default function CompanyLandingPage() {
  return (
    <>
      <section className="pb-14 pt-12 md:pb-20 md:pt-20">
        <LedgerContainer>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:pt-6">
              <Eyebrow>For QCU partner companies</Eyebrow>
              <h1 className="mt-5 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4rem]">
                Interns who <Em>fit</Em>, ranked.
              </h1>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
                Course match 40, required skills 60. Sorted for you.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <LedgerButton href="/signup?type=company" arrow>
                  Register your company
                </LedgerButton>
                <LedgerButton href="/signin?type=company" variant="link">
                  Sign in
                </LedgerButton>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <RankedApplicantsMockup />
            </div>
          </div>
        </LedgerContainer>
      </section>

      <LedgerSection
        id="how-it-works"
        number="01"
        label="Post"
        title={
          <>
            Your post, with <Em>live</Em> counts.
          </>
        }
        intro="Approved by the admin before it goes live."
      >
        <JobPostMockup />
      </LedgerSection>

      <LedgerSection
        id="benefits"
        number="02"
        label="Interview"
        title={
          <>
            Schedule it. The Meet link is <Em>made</Em> for you.
          </>
        }
      >
        <InterviewMockup />
      </LedgerSection>

      <LedgerSection
        number="03"
        label="Be seen"
        title={
          <>
            A profile and a feed students <Em>follow</Em>.
          </>
        }
      >
        <CompanyFeedMockup />
      </LedgerSection>

      <section className="pb-20 pt-8 md:pb-28">
        <LedgerContainer>
          <div data-theme="dark" className="rounded-lg border border-border bg-background px-6 py-12 text-foreground sm:px-10 md:py-16">
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl md:col-span-8">
                Free to post. <Em>Ready</Em> when your intake opens.
              </h2>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <LedgerButton href="/signup?type=company" arrow>
                  Register company
                </LedgerButton>
              </div>
            </div>
            <p className="mt-10 border-t border-border pt-5 text-sm text-muted-foreground">
              For QCU partners.{" "}
              <a
                href="https://qcu.edu.ph/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Become one
              </a>
            </p>
          </div>
        </LedgerContainer>
      </section>
    </>
  );
}
