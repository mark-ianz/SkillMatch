import type { Metadata } from "next";
import { FAQsClient } from "@/components/page_specific/faqs/FAQsClient";
import { faqCategories } from "@/const/faqs";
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
