"use client";

import Link from "next/link";
import { ArrowUpRight, Bell, Bookmark, Newspaper } from "lucide-react";
import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import { NotificationCard } from "@/components/page_specific/notifications/NotificationCard";
import { CompanyPost } from "@/components/page_specific/company_post/CompanyPost";
import { ApplicantCard } from "@/components/page_specific/company/view_job_post/ApplicantCard";
import RenderSteps from "@/components/page_specific/onboarding/RenderSteps";
import SearchSkill from "@/components/common/input/SearchSkill";
import FileUploadField from "@/components/common/input/FileUploadField";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import MockQueryProvider from "@/components/ledger/mockup/MockQueryProvider";
import { DEMO_APPLICANTS, DEMO_DATA_JOB, DEMO_JOBS, DEMO_NOTIFICATIONS, DEMO_POSTS } from "@/components/ledger/demo-fixtures";
import { FOOTER_COLUMNS } from "@/components/global/Footer";
import { faqCategories } from "@/const/faqs";
import { calculateMatchPercentage } from "@/lib/applicant-matching.utils";
import { cn } from "@/lib/utils";
import styles from "./kinetic.module.css";
import ClientOnly from "../ClientOnly";

const noop = () => {};

/* Colour blocks used by the page backdrop (read by KineticLab). */
export const BUTTER = "#FFD23F";
export const COBALT = "#3D3BFF";

function ExampleTag({ className }: { className?: string }) {
  return (
    <span className={cn("font-mono text-[0.65rem] uppercase tracking-[0.18em] opacity-60", className)}>Example</span>
  );
}

/* ───────── What you need to start ───────── */

const NEEDS = [
  { n: "01", title: "QCU email", line: "Checked against QCU's student records." },
  { n: "02", title: "Course", line: "Filled in from your QCU record." },
  { n: "03", title: "Skills", line: "What your match score is made of." },
  { n: "04", title: "Resume", line: "PDF, JPG or PNG, up to 5 MB. You can add it later." },
];

export function StartSection() {
  return (
    <section data-bg={BUTTER} className="relative overflow-x-clip py-[14vh] text-[#0C0C0E]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className={styles.displayMd}>
            <span className="block">FOUR THINGS</span>
            <span className="block">TO START.</span>
          </h2>
          <ol className="mt-10 border-t-2 border-[#0C0C0E]">
            {NEEDS.map((r) => (
              <li key={r.n} data-need className="group grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-b-2 border-[#0C0C0E] py-5 sm:grid-cols-[5rem_1fr]">
                <span className="font-mono text-sm">{r.n}</span>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span className={cn(styles.rowTitle, "transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:translate-x-2")}>
                    {r.title}
                  </span>
                  <span className="max-w-xs text-base leading-snug opacity-75">{r.line}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div data-start-panel className="relative">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold">Student onboarding</span>
            <ExampleTag />
          </div>
          <div className="grid overflow-hidden rounded-[22px] border-2 border-[#0C0C0E] bg-[#0C0C0E] text-base sm:grid-cols-[0.9fr_1.1fr]">
            <div data-theme="dark" inert className="bg-[#141B2D] py-2 text-[#F6F2EA]">
              <RenderSteps type="applicant" />
            </div>
            <div inert className="space-y-5 bg-[#F6F2EA] p-5 text-[#141B2D] sm:p-6">
              <div>
                <p className="mb-2 text-sm font-semibold">Skills</p>
                <SearchSkill selectedSkills={["React", "TypeScript", "SQL"]} onSkillsChange={noop} />
              </div>
              <FileUploadField
                id="lab-resume"
                label="Upload your resume (PDF, JPG, PNG)"
                accept=".pdf,.jpg,.jpeg,.png"
                currentPath="/uploads/resumes/example-resume.pdf"
                optional
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Stay in the loop ───────── */

export function LoopSection() {
  return (
    <section data-bg="#0C0C0E" className="relative overflow-x-clip py-[14vh] text-[#EFEBE3]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={styles.displayMd}>
            <span className="block">STAY IN</span>
            <span className="block text-[#FF4F1A]">THE LOOP.</span>
          </h2>
          <ExampleTag />
        </div>

        <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
          <LoopColumn icon={Bookmark} title="Saved" note="Jobs and companies, kept for later." speed="-6">
            {DEMO_JOBS.slice(0, 2).map((j) => (
              <JobPostPreview key={j.job_post_id} job={j} className="hover:scale-100" />
            ))}
          </LoopColumn>
          <LoopColumn icon={Bell} title="Notifications" note="When a company moves your application." speed="4" className="md:mt-24">
            {DEMO_NOTIFICATIONS.map((n) => (
              <NotificationCard key={n.notification_id} notification={n} />
            ))}
          </LoopColumn>
          <LoopColumn icon={Newspaper} title="Company feed" note="Posts from companies. React and save." speed="-3" className="md:mt-10">
            <MockQueryProvider>
              <CompanyPost post={DEMO_POSTS[0]} />
            </MockQueryProvider>
          </LoopColumn>
        </div>
      </div>
    </section>
  );
}

function LoopColumn({
  icon: Icon,
  title,
  note,
  speed,
  className,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  note: string;
  speed: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div data-parallax={speed} className={cn("min-w-0", className)}>
      <div className="mb-4 flex items-center gap-3">
        <Icon className="size-5 text-[#FF4F1A]" />
        <h3 className={styles.colTitle}>{title}</h3>
      </div>
      <p className="mb-4 text-sm text-[#EFEBE3]/65">{note}</p>
      <div inert className="min-h-64 space-y-3 rounded-[22px] bg-[#EFEBE3] p-3 text-[#141B2D]">
        <ClientOnly>{children}</ClientOnly>
      </div>
    </div>
  );
}

/* ───────── For companies ───────── */

export function CompanySection() {
  const ranked = DEMO_APPLICANTS.map((a) => ({ a, score: calculateMatchPercentage(a, DEMO_DATA_JOB) }))
    .sort((x, y) => y.score - x.score)
    .slice(0, 3);
  return (
    <section data-bg={COBALT} className="relative overflow-x-clip py-[14vh] text-[#EFEBE3]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] opacity-70">For companies</p>
          <h2 className={cn(styles.displayMd, "mt-4")}>
            <span className="block">HIRING?</span>
            <span className="block">SEE WHO</span>
            <span className="block text-[#FFD23F]">FITS.</span>
          </h2>
          <ul className="mt-8 space-y-2 text-lg leading-snug">
            <li>Post an OJT opening. An admin approves it.</li>
            <li>Applicants ranked by course + skills.</li>
            <li>Schedule interviews with a Google Meet link.</li>
          </ul>
          <Link href="/company" className={cn(styles.pill, styles.pillLarge, "mt-8 bg-[#EFEBE3] text-[#0C0C0E]")}>
            SkillMatch for companies <ArrowUpRight className="size-5" aria-hidden />
          </Link>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold">Data Analyst Intern · Best matches</span>
            <ExampleTag />
          </div>
          <ol className="space-y-3">
            {ranked.map(({ a, score }, i) => (
              <li key={a.application_id} data-rank className="grid grid-cols-[auto_1fr] items-center gap-3 sm:gap-5">
                <span className={styles.rankScore} data-rank-score={score}>
                  {score}
                </span>
                <div inert className={cn("min-h-40 min-w-0 text-left text-[#141B2D]", styles.applicantSkin)}>
                  <ClientOnly>
                  <ApplicantCard
                    applicant={a}
                    showMatchPercentage
                    matchPercentage={score}
                    onScheduleInterview={noop}
                    onViewProfile={noop}
                    onStatusChange={noop}
                    onSelectApplicant={noop}
                    onReject={noop}
                  />
                  </ClientOnly>
                </div>
                <span className="sr-only">Rank {i + 1}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── Free ───────── */

export function FreeSection() {
  return (
    <section data-bg="#FF4F1A" data-free className="relative flex min-h-[85svh] items-center overflow-x-clip py-[12vh] text-[#0C0C0E]">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start gap-6 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <p data-zero className={styles.zero} aria-label="Zero pesos">
          ₱0
        </p>
        <div className="max-w-md pb-4">
          <p className={styles.displaySm}>No fees.</p>
          <p className="mt-3 text-lg leading-snug">Not for students. Not for companies partnered with QCU and approved by an admin. Nothing on SkillMatch is paid.</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ teaser ───────── */

const FAQ_IDS = ["who-can-use-skillmatch", "match-score", "upload-resume", "is-skillmatch-free"];

export function FaqTeaser() {
  const all = faqCategories.flatMap((c) => c.questions);
  const picks = FAQ_IDS.map((id) => all.find((q) => q.id === id)).filter((q): q is NonNullable<typeof q> => Boolean(q));
  return (
    <section data-bg="#EFEBE3" className="relative overflow-x-clip py-[14vh] text-[#0C0C0E]">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className={styles.displayMd}>
            <span className="block">ASKED</span>
            <span className="block">OFTEN.</span>
          </h2>
          <Link href="/faqs" className={cn(styles.pill, "mt-8 border-2 border-[#0C0C0E] text-[#0C0C0E]")}>
            All FAQs <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
        <Accordion type="single" collapsible defaultValue={picks[0]?.id} className="border-t-2 border-[#0C0C0E]">
          {picks.map((q) => (
            <AccordionItem key={q.id} value={q.id} className="border-b-2 border-[#0C0C0E]">
              <AccordionTrigger
                className={cn(
                  styles.faqQ,
                  "rounded-none py-6 text-left hover:no-underline focus-visible:ring-2 focus-visible:ring-[#FF4F1A] [&>svg]:size-6 [&>svg]:text-[#0C0C0E]"
                )}
              >
                {q.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-xl pb-6 text-lg leading-snug opacity-80">{q.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ───────── Closing + footer ───────── */

const CLOSING = "LET'S MATCH YOU.";

export function Closing() {
  const year = new Date().getFullYear();
  return (
    <section data-bg="#0C0C0E" data-closing className="relative overflow-x-clip pt-[16vh] text-[#EFEBE3]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <h2 className={styles.closing} aria-label={CLOSING}>
          {CLOSING.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
              {word.split("").map((ch, ci) => (
                <span key={ci} className="inline-block overflow-hidden align-bottom">
                  <span data-char className={cn("inline-block", wi === 2 && "text-[#FF4F1A]")}>
                    {ch}
                  </span>
                </span>
              ))}
              {wi < CLOSING.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
        </h2>
        <div data-closing-cta className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/signup?type=applicant" className={cn(styles.pill, styles.pillXL, "bg-[#FF4F1A] text-[#0C0C0E]")}>
            Create student account <ArrowUpRight className="size-6" aria-hidden />
          </Link>
          <Link href="/signin?type=applicant" className={cn(styles.pill, styles.pillLarge, "border-2 border-[#EFEBE3]/40 text-[#EFEBE3]")}>
            Sign in
          </Link>
        </div>
      </div>

      <footer className="mt-[14vh] border-t border-[#EFEBE3]/15">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <p className="text-lg font-semibold">SkillMatch</p>
            <p className="mt-3 max-w-xs text-sm text-[#EFEBE3]/65">
              The OJT board for Quezon City University students and the companies that host them.
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#EFEBE3]/55">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.footLink}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#EFEBE3]/55">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="mailto:skillmatch.qcu@gmail.com" className={cn(styles.footLink, "break-all")}>
                  skillmatch.qcu@gmail.com
                </a>
              </li>
              <li className="text-[#EFEBE3]/65">
                Quezon City University, 673 Quirino Highway, San Bartolome, Novaliches, Quezon City
              </li>
              <li>
                <a href="https://qcu.edu.ph/contact-us/" target="_blank" rel="noopener noreferrer" className={cn(styles.footLink, "inline-flex items-center gap-1")}>
                  QCU contact directory <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="overflow-hidden">
          <p data-wordmark aria-hidden className={styles.wordmark}>
            SKILLMATCH
          </p>
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-2 px-4 py-6 text-xs text-[#EFEBE3]/55 sm:px-8">
          <p>© {year} SkillMatch</p>
          <p>A student project for Quezon City University.</p>
        </div>
      </footer>
    </section>
  );
}
