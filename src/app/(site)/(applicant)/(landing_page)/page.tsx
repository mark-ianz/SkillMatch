import type { Metadata } from "next";
import { Bell, Bookmark, Building2, Video } from "lucide-react";
import MatchDemo from "@/components/ledger/MatchDemo";
import StatusLedger from "@/components/ledger/StatusLedger";
import Reveal from "@/components/ledger/Reveal";
import LedgerButton from "@/components/ledger/LedgerButton";
import { Em, Eyebrow, LedgerContainer, LedgerSection } from "@/components/ledger/LedgerSection";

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

const steps = [
  {
    title: "Sign up with your QCU email",
    body: "Use Google or email and password. Your email is checked against QCU's student records.",
  },
  {
    title: "Add your skills and resume",
    body: "Your course and skills drive the match score on every post.",
  },
  {
    title: "Filter the board",
    body: "Search by course, location, work arrangement, industry and job category.",
  },
  {
    title: "Apply, then follow it",
    body: "Each application moves through stages you can see, from Applied to Offer.",
  },
];

const extras = [
  { icon: Bookmark, title: "Saved jobs and companies", body: "Keep a shortlist for later." },
  { icon: Bell, title: "Notifications", body: "Hear when a company updates your application." },
  { icon: Video, title: "Interview links", body: "Online interviews come with a Google Meet link." },
  { icon: Building2, title: "Company feed", body: "Read and react to posts from companies." },
];

export default function ApplicantLandingPage() {
  return (
    <>
      {/* 00 — Hero */}
      <section className="pb-16 pt-12 md:pb-24 md:pt-20">
        <LedgerContainer>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 lg:pt-6">
              <Eyebrow>OJT board · Quezon City University</Eyebrow>
              <h1 className="mt-5 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">
                Your skills, <Em>matched</Em> to the right OJT.
              </h1>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
                See how each opening fits your course and skills before you
                apply.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <LedgerButton href="/signup?type=applicant" arrow>
                  Create student account
                </LedgerButton>
                <LedgerButton href="/signin?type=applicant" variant="link">
                  I already have one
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
        label="How it works"
        title={
          <>
            Four steps from sign-in to <Em>shortlist</Em>.
          </>
        }
      >
        <ol className="grid border-t border-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 0.06}
              className="border-b border-border py-6 md:px-6 md:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <span className="font-mono text-xs tabular-nums text-brand-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </LedgerSection>

      <LedgerSection
        number="02"
        label="Tracker"
        title={
          <>
            Know where every application <Em>stands</Em>.
          </>
        }
        intro="The same stages the company sees, updated as they move you along."
      >
        <Reveal>
          <StatusLedger highlight={9} />
        </Reveal>
      </LedgerSection>

      <LedgerSection
        number="03"
        label="Also included"
        title="The rest of your account."
      >
        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {extras.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4 bg-background p-6">
              <Icon className="mt-0.5 size-5 shrink-0 text-brand-strong" aria-hidden />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </LedgerSection>

      {/* CTA */}
      <section className="pb-20 md:pb-28">
        <LedgerContainer>
          <div className="rounded-lg bg-foreground px-6 py-12 text-background sm:px-10 md:py-16">
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl md:col-span-8">
                Free for QCU students. <Em className="text-brand">Start</Em> with your profile.
              </h2>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <LedgerButton
                  href="/signup?type=applicant"
                  arrow
                  className="hover:bg-background hover:text-foreground focus-visible:ring-offset-foreground"
                >
                  Create account
                </LedgerButton>
              </div>
            </div>
            <p className="mt-10 border-t border-background/20 pt-5 text-sm text-background/70">
              Hiring interns?{" "}
              <a
                href="/company"
                className="rounded-sm font-medium text-background underline decoration-background/40 underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
