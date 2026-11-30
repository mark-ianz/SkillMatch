import type { Metadata } from "next";
import LedgerButton from "@/components/ledger/LedgerButton";
import MatchMeter from "@/components/ledger/MatchMeter";
import { Em, Eyebrow, LedgerContainer, LedgerSection } from "@/components/ledger/LedgerSection";
import { RolesMockup } from "@/components/ledger/mockup/AboutMockups";
import { scoreMatch } from "@/lib/applicant-matching.utils";
import { DEMO_APPLICANTS, DEMO_DATA_JOB } from "@/components/ledger/demo-fixtures";

export const metadata: Metadata = {
  title: "About",
  description:
    "SkillMatch is an OJT and internship board for Quezon City University students and QCU-partnered companies, built as a student project at QCU.",
  openGraph: {
    title: "About SkillMatch",
    description:
      "An OJT board for Quezon City University: students find openings that fit their course and skills, companies see applicants ranked by fit.",
  },
};

const top = DEMO_APPLICANTS.find((a) => a.application_id === "a_a") ?? DEMO_APPLICANTS[0];
const breakdown = scoreMatch(top, DEMO_DATA_JOB);

export default function AboutPage() {
  return (
    <main id="top">
      <section className="pb-4 pt-14 md:pt-24">
        <LedgerContainer>
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-balance text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl">
            An OJT board built <Em>for</Em> one university.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            A Quezon City University student project, for QCU students and partner companies.
          </p>
        </LedgerContainer>
      </section>

      <LedgerSection
        number="01"
        label="Who uses it"
        title={
          <>
            Three roles, <Em>one</Em> board.
          </>
        }
      >
        <RolesMockup />
      </LedgerSection>

      <LedgerSection
        number="02"
        label="Matching"
        title={
          <>
            The score is <Em>simple</Em> on purpose.
          </>
        }
        intro="Course 40 + share of required skills 60."
      >
        <div className="max-w-xl rounded-lg border border-border bg-card p-5 sm:p-6">
          <MatchMeter breakdown={breakdown} />
          <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
            Example · Student A on Data Analyst Intern
          </p>
        </div>
      </LedgerSection>

      <LedgerSection number="03" label="Contact" title="Questions or partnership requests?">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <LedgerButton href="/contact" variant="ink" arrow>
            Contact SkillMatch
          </LedgerButton>
          <LedgerButton href="/faqs" variant="link">
            Read the FAQs
          </LedgerButton>
        </div>
      </LedgerSection>
      <div className="pb-12" />
    </main>
  );
}
