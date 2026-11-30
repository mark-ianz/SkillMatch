"use client";

import { Card } from "@/components/ui/card";
import { Filter } from "lucide-react";
import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import { FilterContent } from "@/components/page_specific/explore/job-postings/JobExploreFilter";
import { ApplicationCard } from "@/components/page_specific/application-tracker/ApplicationCard";
import { ApplicationStats } from "@/components/page_specific/application-tracker/ApplicationStats";
import { statusConfig } from "@/components/page_specific/application-tracker/applicationStatusConfig";
import { NotificationCard } from "@/components/page_specific/notifications/NotificationCard";
import { CompanyPost } from "@/components/page_specific/company_post/CompanyPost";
import { BrowserFrame, PhoneFrame } from "./Frames";
import MockQueryProvider from "./MockQueryProvider";
import { Stagger, StaggerItem } from "../Stagger";
import { DEMO_APPLICATIONS, DEMO_JOBS, DEMO_NOTIFICATIONS, DEMO_POSTS } from "../demo-fixtures";

const noop = () => {};
const BSIT = "Bachelor of Science in Information Technology";

/** Explore page: the real filter panel content + real job cards. */
export function ExploreMockup() {
  return (
    <BrowserFrame url="skillmatch / explore / jobs">
      <div className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)]">
        <Card className="hidden max-h-[27rem] overflow-hidden p-4 md:block">
          <div className="mb-3 flex items-center gap-2">
            <Filter className="size-4" />
            <h3 className="font-semibold">Filters</h3>
          </div>
          <FilterContent
            exploreType="job-postings"
            filters={{ courses: [BSIT], locations: [], workArrangement: ["Hybrid"], industries: [], jobCategories: [] }}
            handleFilterChange={noop}
          />
        </Card>
        <Stagger className="min-w-0 space-y-3">
          {DEMO_JOBS.slice(0, 3).map((job, i) => (
            <StaggerItem key={job.job_post_id}>
              <JobPostPreview job={job} isSelected={i === 0} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </BrowserFrame>
  );
}

/** Application tracker: real stats strip and application cards. */
export function TrackerMockup() {
  return (
    <BrowserFrame url="skillmatch / applicant / application-tracker">
      <MockQueryProvider>
        <Stagger className="space-y-4">
          <StaggerItem>
            <ApplicationStats applications={DEMO_APPLICATIONS} />
          </StaggerItem>
          {DEMO_APPLICATIONS.slice(0, 2).map((app) => (
            <StaggerItem key={app.application_id}>
              <ApplicationCard
                application={app}
                statusConfig={statusConfig[String(app.application_status_id) as keyof typeof statusConfig]}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </MockQueryProvider>
    </BrowserFrame>
  );
}

/** Two phones: notifications and the company feed with reactions. */
export function UpdatesMockup() {
  return (
    <Stagger className="grid items-start gap-8 md:grid-cols-2" gap={0.15}>
      <StaggerItem>
        <PhoneFrame title="Notifications">
          {DEMO_NOTIFICATIONS.map((n) => (
            <NotificationCard key={n.notification_id} notification={n} />
          ))}
        </PhoneFrame>
      </StaggerItem>
      <StaggerItem className="md:mt-16">
        <PhoneFrame title="Feed">
          <MockQueryProvider>
            <CompanyPost post={DEMO_POSTS[0]} />
          </MockQueryProvider>
        </PhoneFrame>
      </StaggerItem>
    </Stagger>
  );
}
