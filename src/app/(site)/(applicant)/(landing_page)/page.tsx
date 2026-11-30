import type { Metadata } from "next";
import MatchDemo from "@/components/ledger/MatchDemo";
import LedgerButton from "@/components/ledger/LedgerButton";
import { Em, Eyebrow, LedgerContainer, LedgerSection } from "@/components/ledger/LedgerSection";
import { ExploreMockup, TrackerMockup, UpdatesMockup } from "@/components/ledger/mockup/StudentMockups";

export const metadata: Metadata = {
  title: { absolute: "SkillMatch — OJT matching for QCU students" },
  description:
    "Find OJT and internship openings from QCU-partnered companies. Each post shows how it fits your course and skills. Apply and track every stage in one place.",
  openGraph: {
    title: "SkillMatch — OJT matching for QCU students",
    description:
      "OJT openings for Quezon City University students, scored against your course and skills.",
  },
};

export default function ApplicantLandingPage() {
  return (
    <>
      <section className="pb-14 pt-12 md:pb-20 md:pt-20">
        <LedgerContainer>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 lg:pt-6">
              <Eyebrow>OJT board · Quezon City University</Eyebrow>
              <h1 className="mt-5 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">
                Your skills, <Em>matched</Em> to the right OJT.
              </h1>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
                Every post shows how it fits your course and skills.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <LedgerButton href="/signup?type=applicant" arrow>
                  Create student account
                </LedgerButton>
                <LedgerButton href="/signin?type=applicant" variant="link">
                  Sign in
                </LedgerButton>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6">
              <MatchDemo />
            </div>
          </div>
        </LedgerContainer>
      </section>

      <LedgerSection
        id="how-it-works"
        number="01"
        label="Find"
        title={
          <>
            Filter by what you <Em>study</Em>.
          </>
        }
        intro="Course, location, arrangement, industry, category."
      >
        <ExploreMockup />
      </LedgerSection>

      <LedgerSection
        number="02"
        label="Track"
        title={
          <>
            Every stage, <Em>one</Em> tracker.
          </>
        }
        intro="Interviews arrive with their Google Meet link."
      >
        <TrackerMockup />
      </LedgerSection>

      <LedgerSection
        number="03"
        label="Hear back"
        title={
          <>
            Updates, and the companies <Em>behind</Em> them.
          </>
        }
      >
        <UpdatesMockup />
      </LedgerSection>

      <section className="pb-20 pt-8 md:pb-28">
        <LedgerContainer>
          <div data-theme="dark" className="rounded-lg border border-border bg-background px-6 py-12 text-foreground sm:px-10 md:py-16">
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl md:col-span-8">
                Free for QCU students. <Em>Start</Em> with your profile.
              </h2>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <LedgerButton href="/signup?type=applicant" arrow>
                  Create account
                </LedgerButton>
              </div>
            </div>
            <p className="mt-10 border-t border-border pt-5 text-sm text-muted-foreground">
              Hiring interns?{" "}
              <a
                href="/company"
                className="rounded-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                SkillMatch for companies
              </a>
            </p>
          </div>
        </LedgerContainer>
      </section>
    </>
  );
}
