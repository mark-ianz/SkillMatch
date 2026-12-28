import { JobPostStatusId, JobPostStatusName } from "@/types/status.types";

export interface JobStatusConfig {
  label: string;
  className: string;
  bgColor: string;
  textColor: string;
}

export const jobStatusConfigByName: Record<JobPostStatusName, JobStatusConfig> = {
  active: {
    label: "Active",
    className: "bg-signal text-ink border-transparent",
    bgColor: "bg-signal text-ink border-transparent",
    textColor: "text-ink",
  },
  pending: {
    label: "Pending",
    className: "bg-butter text-ink border-transparent",
    bgColor: "bg-butter text-ink border-transparent",
    textColor: "text-ink",
  },
  rejected: {
    label: "Rejected",
    className: "bg-ink text-bone border-transparent",
    bgColor: "bg-ink text-bone border-transparent",
    textColor: "text-bone",
  },
  disabled: {
    label: "Disabled",
    className: "bg-muted text-muted-foreground border-border",
    bgColor: "bg-muted text-muted-foreground border-border",
    textColor: "text-muted-foreground",
  },
  filled: {
    label: "Filled",
    className: "bg-cobalt text-bone border-transparent",
    bgColor: "bg-cobalt text-bone border-transparent",
    textColor: "text-bone",
  },
  closed: {
    label: "Closed",
    className: "bg-muted text-muted-foreground border-border",
    bgColor: "bg-muted text-muted-foreground border-border",
    textColor: "text-muted-foreground",
  },
  onboarding: {
    label: "Onboarding",
    className: "bg-butter text-ink border-transparent",
    bgColor: "bg-butter text-ink border-transparent",
    textColor: "text-ink",
  },
};

export const jobStatusConfigById: Record<JobPostStatusId, JobStatusConfig> = {
  1: jobStatusConfigByName.active,
  2: jobStatusConfigByName.pending,
  3: jobStatusConfigByName.rejected,
  4: jobStatusConfigByName.disabled,
  5: jobStatusConfigByName.filled,
  6: jobStatusConfigByName.closed,
  7: jobStatusConfigByName.onboarding,
  8: jobStatusConfigByName.active, // Not a job post status
  9: jobStatusConfigByName.active, // Not a job post status
  10: jobStatusConfigByName.active, // Not a job post status
  11: jobStatusConfigByName.active, // Not a job post status
  12: jobStatusConfigByName.active, // Not a job post status
  13: jobStatusConfigByName.active, // Not a job post status
  14: jobStatusConfigByName.active, // Not a job post status
};

export const getJobStatusConfig = (statusId: JobPostStatusId): JobStatusConfig => {
  return jobStatusConfigById[statusId] || jobStatusConfigByName.active;
};
