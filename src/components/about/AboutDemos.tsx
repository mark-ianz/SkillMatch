"use client";

import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import { ApplicantCard } from "@/components/page_specific/company/view_job_post/ApplicantCard";
import CompaniesTable from "@/components/admin/CompaniesTable";
import MockQueryProvider from "@/components/ledger/mockup/MockQueryProvider";
import { DEMO_APPLICANTS, DEMO_DATA_JOB, DEMO_JOBS } from "@/components/ledger/demo-fixtures";
import { calculateMatchPercentage } from "@/lib/applicant-matching.utils";
import ClientOnly from "@/components/site/ClientOnly";
import { DemoFrame } from "@/components/site/Section";
import FitToWidth from "@/components/site/FitToWidth";

const noop = () => {};

/** Real app components with example data, one per role. Dates render client-side only. */
export function StudentDemo() {
  return (
    <DemoFrame className="p-2">
      <ClientOnly fallback={<div className="h-44" />}>
        <JobPostPreview job={DEMO_JOBS[1]} isSelected className="hover:scale-100" />
      </ClientOnly>
    </DemoFrame>
  );
}

export function CompanyDemo() {
  const top = DEMO_APPLICANTS.find((a) => a.application_id === "a_a") ?? DEMO_APPLICANTS[0];
  return (
    <DemoFrame className="p-2">
      <ClientOnly fallback={<div className="h-52" />}>
        <ApplicantCard
          applicant={top}
          showMatchPercentage
          matchPercentage={calculateMatchPercentage(top, DEMO_DATA_JOB)}
          onScheduleInterview={noop}
          onViewProfile={noop}
          onStatusChange={noop}
          onSelectApplicant={noop}
          onReject={noop}
        />
      </ClientOnly>
    </DemoFrame>
  );
}

export function AdminDemo() {
  return (
    <DemoFrame className="p-4">
      <FitToWidth width={980}>
        <ClientOnly fallback={<div className="h-80" />}>
          <MockQueryProvider>
            <CompaniesTable />
          </MockQueryProvider>
        </ClientOnly>
      </FitToWidth>
    </DemoFrame>
  );
}
