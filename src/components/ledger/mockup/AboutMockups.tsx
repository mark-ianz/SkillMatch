"use client";

import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import { ApplicantCard } from "@/components/page_specific/company/view_job_post/ApplicantCard";
import CompaniesTable from "@/components/admin/CompaniesTable";
import { calculateMatchPercentage } from "@/lib/applicant-matching.utils";
import { BrowserFrame } from "./Frames";
import MockQueryProvider from "./MockQueryProvider";
import { Stagger, StaggerItem } from "../Stagger";
import { Eyebrow } from "../LedgerSection";
import { DEMO_APPLICANTS, DEMO_DATA_JOB, DEMO_JOBS } from "../demo-fixtures";

const noop = () => {};

/** The three roles, each shown by the screen it actually works in. */
export function RolesMockup() {
  const top = DEMO_APPLICANTS.find((a) => a.application_id === "a_a") ?? DEMO_APPLICANTS[0];
  return (
    <Stagger className="grid gap-6 lg:grid-cols-2" gap={0.12}>
      <StaggerItem className="min-w-0">
        <Eyebrow className="mb-3">Students apply</Eyebrow>
        <BrowserFrame url="skillmatch / explore / jobs">
          <JobPostPreview job={DEMO_JOBS[1]} isSelected />
        </BrowserFrame>
      </StaggerItem>
      <StaggerItem className="min-w-0">
        <Eyebrow className="mb-3">Companies rank</Eyebrow>
        <BrowserFrame url="skillmatch / company / applicants">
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
        </BrowserFrame>
      </StaggerItem>
      <StaggerItem className="min-w-0 lg:col-span-2">
        <Eyebrow className="mb-3">The admin approves</Eyebrow>
        <BrowserFrame url="skillmatch / admin / companies" bodyClassName="overflow-hidden">
          <MockQueryProvider>
            <div className="min-w-[44rem]">
              <CompaniesTable />
            </div>
          </MockQueryProvider>
        </BrowserFrame>
      </StaggerItem>
    </Stagger>
  );
}
