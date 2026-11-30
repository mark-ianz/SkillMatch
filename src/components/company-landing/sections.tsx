"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RenderSteps from "@/components/page_specific/onboarding/RenderSteps";
import { ApplicantCard } from "@/components/page_specific/company/view_job_post/ApplicantCard";
import { CompanyPost } from "@/components/page_specific/company_post/CompanyPost";
import MockQueryProvider from "@/components/ledger/mockup/MockQueryProvider";
import { DEMO_POSTS } from "@/components/ledger/demo-fixtures";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";
import ClientOnly from "@/components/site/ClientOnly";
import Section, { DemoFrame } from "@/components/site/Section";
import { cn } from "@/lib/utils";
import { CANDIDATES, POST } from "./data";
import styles from "./sections.module.css";

gsap.registerPlugin(ScrollTrigger);
const noop = () => {};

/**
 * Entrance choreography for a section: [data-enter] children rise in one
 * beat (lead first), once, as the section arrives. Off for reduced motion.
 */
function Enter({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-enter]", {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 78%", once: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

const STEPS = [
  { n: "01", title: "Register", line: "Company details, profile and links." },
  { n: "02", title: "Documents", line: "Your MOU or letter of intent with QCU, plus business documents." },
  { n: "03", title: "Admin review", line: "A SkillMatch admin approves the account. Then you can post." },
];

export function StepsSection() {
  return (
    <Section id="how-it-works" tone="bone" className="scroll-mt-[var(--header-h)]">
      <Enter className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
        <div>
          <h2 data-enter className="type-display-md">
            <span className="block">FROM POST</span>
            <span className="block">TO PEOPLE.</span>
          </h2>
          <ol className="mt-10 border-t-2 border-ink">
            {STEPS.map((s) => (
              <li key={s.n} data-enter className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-4 border-b-2 border-ink py-5">
                <span className="font-mono text-sm">{s.n}</span>
                <div>
                  <p className="type-title">{s.title}</p>
                  <p className="mt-1 text-base leading-snug">{s.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div data-enter>
          <p className="mb-3 text-sm font-semibold">Company onboarding · the real steps</p>
          <div data-theme="dark" inert className={cn(styles.rail, "overflow-hidden rounded-card border-2 border-ink bg-ink py-2 text-bone")}>
            <RenderSteps type="employer" />
          </div>
        </div>
      </Enter>
    </Section>
  );
}

const STAGES = [13, 14, 9, 10] as const;

export function ShortlistSection() {
  const top = [...CANDIDATES].sort((a, b) => a.rank - b.rank).slice(0, 3);
  return (
    <Section id="benefits" tone="signal" className="scroll-mt-[var(--header-h)]">
      <Enter className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 data-enter className="type-display-md">
            <span className="block">MAKE EVERY</span>
            <span className="block">SHORTLIST</span>
            <span className="block">COUNT.</span>
          </h2>
          <p data-enter className="mt-6 max-w-md text-lg leading-snug">
            Course match 40, required skills 60. Then move each applicant through your stages.
          </p>
          <ul data-enter className="mt-6 flex flex-wrap gap-2" aria-label="Stages">
            {STAGES.map((id) => {
              const s = APPLICATION_STATUS_CONFIG[id];
              const Icon = s.icon;
              return (
                <li key={id} className="inline-flex items-center gap-1.5 rounded-pill border-2 border-ink px-3 py-1.5 text-sm font-semibold">
                  <Icon className="size-4" aria-hidden />
                  {s.label}
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p data-enter className="mb-3 text-sm font-semibold">
            {POST.job_title} · Best matches · Example
          </p>
          <ol className="grid gap-3">
            {top.map((c) => (
              <li key={c.applicant.application_id} data-enter>
                <DemoFrame className={cn(styles.cards, "min-h-40")}>
                  <ClientOnly fallback={<div className="h-40" />}>
                    <ApplicantCard
                      applicant={c.applicant}
                      showMatchPercentage
                      matchPercentage={c.score}
                      onScheduleInterview={noop}
                      onViewProfile={noop}
                      onStatusChange={noop}
                      onSelectApplicant={noop}
                      onReject={noop}
                    />
                  </ClientOnly>
                </DemoFrame>
              </li>
            ))}
          </ol>
        </div>
      </Enter>
    </Section>
  );
}

export function MeetSection() {
  const interviewee = CANDIDATES.find((c) => c.applicant.interview_link)?.applicant ?? CANDIDATES[0].applicant;
  return (
    <Section tone="ink">
      <Enter className="grid gap-12 lg:grid-cols-2">
        <div className="min-w-0">
          <h2 data-enter className="type-display-sm">
            <span className="block">ONE TAP</span>
            <span className="block text-signal">TO MEET.</span>
          </h2>
          <p data-enter className="mt-4 max-w-sm text-lg leading-snug text-bone/85">
            Schedule an online interview and a Google Meet link is made for you.
          </p>
          <div data-enter className="mt-8">
            <DemoFrame className={styles.cards}>
              <ClientOnly fallback={<div className="h-52" />}>
                <ApplicantCard
                  applicant={interviewee}
                  showMatchPercentage
                  matchPercentage={CANDIDATES.find((c) => c.applicant === interviewee)?.score ?? 0}
                  onScheduleInterview={noop}
                  onViewProfile={noop}
                  onStatusChange={noop}
                  onSelectApplicant={noop}
                  onReject={noop}
                />
              </ClientOnly>
            </DemoFrame>
          </div>
        </div>
        <div className="min-w-0">
          <h2 data-enter className="type-display-sm">
            <span className="block">BE SEEN</span>
            <span className="block text-butter">IN THE FEED.</span>
          </h2>
          <p data-enter className="mt-4 max-w-sm text-lg leading-snug text-bone/85">
            Post updates students can react to and save.
          </p>
          <div data-enter className="mt-8">
            <DemoFrame className="p-2">
              <ClientOnly fallback={<div className="h-64" />}>
                <MockQueryProvider>
                  <CompanyPost post={DEMO_POSTS[0]} />
                </MockQueryProvider>
              </ClientOnly>
            </DemoFrame>
          </div>
        </div>
      </Enter>
    </Section>
  );
}
