"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApplicantCard } from "@/components/page_specific/company/view_job_post/ApplicantCard";
import { JobDetailsCard } from "@/components/page_specific/company/view_job_post/JobDetailsCard";
import { CompanyProfile } from "@/components/page_specific/explore/company/CompanyProfile";
import { CompanyPost } from "@/components/page_specific/company_post/CompanyPost";
import { calculateMatchPercentage } from "@/lib/applicant-matching.utils";
import Reveal from "../Reveal";
import { BrowserFrame } from "./Frames";
import MockQueryProvider from "./MockQueryProvider";
import { Stagger, StaggerItem } from "../Stagger";
import { DEMO_APPLICANTS, DEMO_COMPANY, DEMO_DATA_JOB, DEMO_POSTS } from "../demo-fixtures";

const noop = () => {};

/**
 * Company hero: the real applicant cards for a post. They arrive newest-first,
 * then switch to the dashboard's "Show Best Matches" order, scored by the same
 * calculateMatchPercentage the company sees.
 */
export function RankedApplicantsMockup({ visualTone = "default" }: { visualTone?: "default" | "tactile" }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [best, setBest] = useState(false);
  const touched = useRef(false);

  const scored = useMemo(
    () => DEMO_APPLICANTS.map((a) => ({ a, score: calculateMatchPercentage(a, DEMO_DATA_JOB) })),
    []
  );

  useEffect(() => {
    if (!inView || touched.current) return;
    if (reduce) {
      setBest(true);
      return;
    }
    const t = window.setTimeout(() => {
      if (!touched.current) setBest(true);
    }, 1600);
    return () => window.clearTimeout(t);
  }, [inView, reduce]);

  const rows = best ? [...scored].sort((x, y) => y.score - x.score) : scored;

  return (
    <div ref={ref}>
      <BrowserFrame
        url="skillmatch / company / job-postings / data-analyst-intern"
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">
              Applicants <span className="font-normal text-muted-foreground">· {scored.length}</span>
            </p>
            <Button
              size="sm"
              variant={best ? "default" : "outline"}
              aria-pressed={best}
              onClick={() => {
                touched.current = true;
                setBest((b) => !b);
              }}
            >
              <Sparkles className="size-4" />
              {best ? "Show All" : "Show Best Matches"}
            </Button>
          </div>
        }
      >
        <ol className="space-y-3">
          <AnimatePresence initial={false}>
            {rows.map(({ a, score }) => (
              <motion.li
                key={a.application_id}
                layout={!reduce}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 32 }}
              >
                <ApplicantCard
                  applicant={a}
                  visualTone={visualTone}
                  showMatchPercentage={best}
                  matchPercentage={score}
                  onScheduleInterview={noop}
                  onViewProfile={noop}
                  onStatusChange={noop}
                  onSelectApplicant={noop}
                  onReject={noop}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </BrowserFrame>
    </div>
  );
}

/** The company's own view of a post: details, counts and requirements. */
export function JobPostMockup() {
  const counts = {
    total: DEMO_APPLICANTS.length,
    shortlisted: DEMO_APPLICANTS.filter((a) => a.company_status_id === 13).length,
    interviews: DEMO_APPLICANTS.filter((a) => a.company_status_id === 9).length,
  };
  return (
    <BrowserFrame url="skillmatch / company / job-postings / data-analyst-intern" bodyClassName="max-h-[34rem] overflow-hidden">
      <JobDetailsCard
        jobPost={DEMO_DATA_JOB}
        totalApplicants={counts.total}
        shortlistedCount={counts.shortlisted}
        interviewsCount={counts.interviews}
        onEditJob={noop}
        onMarkAsFilled={noop}
        onClosePosting={noop}
        isUpdating={false}
      />
    </BrowserFrame>
  );
}

/** Applicant with an interview scheduled, showing the Google Meet link. */
export function InterviewMockup() {
  const interviewee = DEMO_APPLICANTS.find((a) => a.company_status_id === 9) ?? DEMO_APPLICANTS[0];
  return (
    <BrowserFrame url="skillmatch / company / applicants / interview">
      <Reveal>
        <ApplicantCard
          applicant={interviewee}
          showMatchPercentage
          matchPercentage={calculateMatchPercentage(interviewee, DEMO_DATA_JOB)}
          onScheduleInterview={noop}
          onViewProfile={noop}
          onStatusChange={noop}
          onSelectApplicant={noop}
          onReject={noop}
        />
      </Reveal>
    </BrowserFrame>
  );
}

/** Company profile header + a feed post with reactions. */
export function CompanyFeedMockup() {
  return (
    <BrowserFrame url="skillmatch / feed">
      <MockQueryProvider>
        <Stagger className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" gap={0.12}>
          <StaggerItem className="min-w-0">
            <CompanyProfile company={DEMO_COMPANY} />
          </StaggerItem>
          <StaggerItem className="min-w-0">
            <CompanyPost post={DEMO_POSTS[0]} />
          </StaggerItem>
        </Stagger>
      </MockQueryProvider>
    </BrowserFrame>
  );
}
