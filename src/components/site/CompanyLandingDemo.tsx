"use client";

import { useMemo, useState } from "react";
import { DEMO_APPLICANTS, DEMO_DATA_JOB, DEMO_POSTS } from "@/components/ledger/demo-fixtures";
import { calculateMatchPercentage } from "@/lib/applicant-matching.utils";
import { DemoFrame } from "@/components/site/Section";
import { cn } from "@/lib/utils";
import { ApplicantCard } from "@/components/page_specific/company/view_job_post/ApplicantCard";
import styles from "./companyLandingDemo.module.css";

const noop = () => {};

export function CompanyLandingDemo() {
  const [best, setBest] = useState(true);
  const [liked, setLiked] = useState(false);
  const applicants = useMemo(() => DEMO_APPLICANTS.map((applicant) => ({ applicant, score: calculateMatchPercentage(applicant, DEMO_DATA_JOB) })).sort((a, b) => best ? b.score - a.score : 0), [best]);
  return <div className="space-y-5">
    <DemoFrame className="overflow-hidden border border-border p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4"><div><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Example · New job post</p><h3 className="mt-1 font-display text-2xl">Tell students what they’ll do.</h3></div><span className="rounded-pill bg-butter px-3 py-1 text-xs font-bold text-ink">Post for free</span></div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2"><label className="text-xs font-semibold">Job title<div className="mt-1 rounded-xl border border-border bg-background p-3 text-sm font-normal">Data Analyst Intern</div></label><label className="text-xs font-semibold">Work arrangement<div className="mt-1 rounded-xl border border-border bg-background p-3 text-sm font-normal">On-site · Quezon City</div></label><label className="text-xs font-semibold sm:col-span-2">Required skills<div className="mt-1 rounded-xl border border-border bg-background p-3 text-sm font-normal">SQL, Excel, Python, Power BI</div></label></div>
      <p className="mt-4 text-sm text-muted-foreground">Your post goes live after admin approval.</p>
    </DemoFrame>
    <DemoFrame className={cn(styles.applicantCards, "overflow-hidden border border-border p-5 sm:p-7")}>
      <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Example · Applicants</p><h3 className="mt-1 font-display text-2xl">Best fit, at the top.</h3></div><button onClick={() => setBest(!best)} aria-pressed={best} className="rounded-pill bg-ink px-4 py-2 text-xs font-semibold text-bone transition-transform active:scale-[.97]">{best ? "Best matches" : "Recent first"}</button></div>
      <ol className="mt-4 space-y-3">{applicants.slice(0, 3).map(({ applicant, score }) => <li key={applicant.application_id}><ApplicantCard applicant={applicant} showMatchPercentage={best} matchPercentage={score} onScheduleInterview={noop} onViewProfile={noop} onStatusChange={noop} onSelectApplicant={noop} onReject={noop} /></li>)}</ol>
      <p className="mt-3 text-xs text-muted-foreground">Course fit 40% · Required skills 60%</p>
    </DemoFrame>
    <div className="grid gap-5 md:grid-cols-2">
      <DemoFrame className="border border-border p-5"><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Example · Interview</p><h3 className="mt-2 font-display text-2xl">One tap to meet.</h3><p className="mt-2 text-sm">Student A · Data Analyst Intern</p><div className="mt-4 rounded-xl bg-bone p-4 text-sm text-ink"><strong>Tue, 10:30 AM</strong><br/><span className="text-muted-foreground">Online interview</span><p className="mt-3 break-all font-mono text-xs text-cobalt">meet.google.com/example-link</p></div></DemoFrame>
      <DemoFrame className="border border-border p-5"><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Example · Company feed</p><h3 className="mt-2 font-display text-2xl">{DEMO_POSTS[0].title}</h3><p className="mt-3 text-sm">{DEMO_POSTS[0].content}</p><button onClick={() => setLiked(!liked)} aria-pressed={liked} className="mt-4 rounded-pill border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-bone">♥ {liked ? 13 : 12} reactions</button></DemoFrame>
    </div>
  </div>;
}

export function PartnershipSteps() {
  return <div className="grid gap-3 sm:grid-cols-3">{[{ n:"01", title:"Register", text:"Add your company profile and contact details." },{ n:"02", title:"Share documents", text:"Submit your MOU or Letter of Intent with QCU." },{ n:"03", title:"Admin review", text:"Your company account is reviewed before access." }].map((step) => <article key={step.n} className={cn("rounded-card bg-bone p-5 text-ink")}><p className="font-mono text-sm">{step.n}</p><h3 className="mt-5 font-display text-2xl">{step.title}</h3><p className="mt-2 text-sm leading-relaxed">{step.text}</p></article>)}</div>;
}
