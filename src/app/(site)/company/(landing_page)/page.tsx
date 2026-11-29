import type { Metadata } from "next";
import { Bell, CalendarCheck, FileCheck2, Megaphone } from "lucide-react";
import RankedApplicantsDemo from "@/components/ledger/RankedApplicantsDemo";
import Reveal from "@/components/ledger/Reveal";
import LedgerButton from "@/components/ledger/LedgerButton";
import { Em, Eyebrow, LedgerContainer, LedgerSection } from "@/components/ledger/LedgerSection";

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

const steps = [
  {
    title: "Register your company",
    body: "Add your profile and upload your QCU partnership and business documents (MOU, permits, registrations).",
  },
  {
    title: "Get approved",
    body: "A SkillMatch admin reviews the documents. You can post once the account is approved.",
  },
  {
    title: "Post an opening",
    body: "List the role, required courses, technical and soft skills, slots, and On-site, Hybrid or Remote.",
  },
  {
    title: "Shortlist and interview",
    body: "Rank applicants by match score, then shortlist, hold, schedule an interview and select.",
  },
];

const tools = [
  {
    icon: FileCheck2,
    title: "Applicant stages",
    body: "Move each student through Shortlisted, On Hold, Interview and Selected. They see every change.",
  },
  {
    icon: CalendarCheck,
    title: "Interview scheduling",
    body: "Set a date and choose online or in person. Online interviews can use a generated Google Meet link.",
  },
  {
    icon: Megaphone,
    title: "Company feed",
    body: "Publish posts to the student feed. Students can react and save them.",
  },
  {
    icon: Bell,
    title: "Notifications",
    body: "Know when a student applies or responds to an offer.",
  },
];

export default function CompanyLandingPage() {
  return (
    <>
      {/* 00 — Hero */}
      <section className="pb-16 pt-12 md:pb-24 md:pt-20">
        <LedgerContainer>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 lg:pt-6">
              <Eyebrow>For QCU partner companies</Eyebrow>
              <h1 className="mt-5 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">
                Interns who <Em>fit</Em> the role, ranked.
              </h1>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
                Post an OJT opening. Every applicant gets a score for course
                and skill fit, so the shortlist starts itself.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <LedgerButton href="/signup?type=company" arrow>
                  Register your company
                </LedgerButton>
                <LedgerButton href="/signin?type=company" variant="link">
                  Sign in
                </LedgerButton>
              </div>
              <p className="mt-6 max-w-sm text-sm text-muted-foreground">
                Open to companies partnered with Quezon City University.
              </p>
            </div>
            <div className="min-w-0 lg:col-span-6">
              <RankedApplicantsDemo />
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
            From registration to your <Em>first</Em> intern.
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
        id="benefits"
        number="02"
        label="The score"
        title={
          <>
            One rule, <Em>shown</Em> on every applicant.
          </>
        }
        intro="Course match is worth 40 points. The share of your required skills the student lists is worth 60. Nothing hidden."
      >
        <Reveal>
          <dl className="grid border-l border-t border-border sm:grid-cols-3">
            <div className="border-b border-r border-border p-6">
              <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">Course</dt>
              <dd className="mt-3 text-5xl font-semibold tracking-[-0.03em] tabular-nums">40</dd>
              <dd className="mt-2 text-sm text-muted-foreground">Student&apos;s course is one you listed.</dd>
            </div>
            <div className="border-b border-r border-border p-6">
              <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">Skills</dt>
              <dd className="mt-3 text-5xl font-semibold tracking-[-0.03em] tabular-nums text-brand-strong">60</dd>
              <dd className="mt-2 text-sm text-muted-foreground">Proportional to required skills matched.</dd>
            </div>
            <div className="border-b border-r border-border p-6">
              <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">Total</dt>
              <dd className="mt-3 text-5xl font-semibold tracking-[-0.03em] tabular-nums">100</dd>
              <dd className="mt-2 text-sm text-muted-foreground">The Best Matches view ranks applicants by it.</dd>
            </div>
          </dl>
        </Reveal>
      </LedgerSection>

      <LedgerSection number="03" label="Tools" title="Everything after the post.">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {tools.map(({ icon: Icon, title, body }) => (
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

      <section className="pb-20 md:pb-28">
        <LedgerContainer>
          <div className="rounded-lg bg-foreground px-6 py-12 text-background sm:px-10 md:py-16">
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl md:col-span-8">
                Free to post. <Em className="text-brand">Ready</Em> when your intake opens.
              </h2>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <LedgerButton
                  href="/signup?type=company"
                  arrow
                  className="hover:bg-background hover:text-foreground focus-visible:ring-offset-foreground"
                >
                  Register company
                </LedgerButton>
              </div>
            </div>
            <p className="mt-10 border-t border-background/20 pt-5 text-sm text-background/70">
              Not yet a QCU partner?{" "}
              <a
                href="https://qcu.edu.ph/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm font-medium text-background underline decoration-background/40 underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Contact QCU first
              </a>
            </p>
          </div>
        </LedgerContainer>
      </section>
    </>
  );
}
