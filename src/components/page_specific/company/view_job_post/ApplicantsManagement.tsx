"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, Target, TrendingUp } from "lucide-react";
import { ApplicationWithUserDetails } from "@/types/application.types";
import { JobPost } from "@/types/job_post.types";
import { ApplicantCard } from "./ApplicantCard";
import { StatusCategory } from "@/const/applicationStatusConfig";
import {
  organizeApplicantsByStatus,
  getBestMatchingCandidates,
  calculateMatchPercentage,
} from "@/lib/applicant-matching.utils";

// Tab configuration for cleaner code
const TAB_CONFIG: { value: StatusCategory; label: string }[] = [
  { value: "ALL", label: "All Applicants" },
  { value: "APPLIED", label: "Applied" },
  { value: "SHORTLISTED", label: "Shortlisted" },
  { value: "ON_HOLD", label: "On Hold" },
  { value: "INTERVIEW_SCHEDULED", label: "Interview" },
  { value: "SELECTED", label: "Selected" },
  { value: "OFFER_ACCEPTED", label: "Accepted" },
  { value: "OFFER_DECLINED", label: "Declined" },
  { value: "REJECTED", label: "Rejected" },
];

interface ApplicantsManagementProps {
  applicants: ApplicationWithUserDetails[] | undefined;
  jobPost: JobPost;
  onScheduleInterview: (applicant: ApplicationWithUserDetails) => void;
  onViewProfile: (applicant: ApplicationWithUserDetails) => void;
  onStatusChange: (application_id: string, status_id: number) => void;
  onSelectApplicant: (application_id: string) => void;
  onReject: (application_id: string) => void;
}

export function ApplicantsManagement({
  applicants,
  jobPost,
  onScheduleInterview,
  onViewProfile,
  onStatusChange,
  onSelectApplicant,
  onReject,
}: ApplicantsManagementProps) {
  const [showBestCandidates, setShowBestCandidates] = useState(false);
  const [activeTab, setActiveTab] = useState<StatusCategory>("ALL");

  const applicantsByStatus = organizeApplicantsByStatus(applicants);
  const bestCandidates = applicants
    ? getBestMatchingCandidates(applicants, jobPost)
    : [];

  const renderApplicantCard = (
    applicant: ApplicationWithUserDetails,
    showMatch: boolean = false
  ) => (
    <ApplicantCard
      key={applicant.application_id}
      applicant={applicant}
      showMatchPercentage={showMatch}
      matchPercentage={
        showMatch ? calculateMatchPercentage(applicant, jobPost) : undefined
      }
      onScheduleInterview={onScheduleInterview}
      onViewProfile={onViewProfile}
      onStatusChange={onStatusChange}
      onSelectApplicant={onSelectApplicant}
      onReject={onReject}
    />
  );

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CardTitle className="text-lg sm:text-xl">Applicants Management</CardTitle>
          <Button
            variant={showBestCandidates ? "default" : "outline"}
            size="sm"
            onClick={() => setShowBestCandidates(!showBestCandidates)}
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <TrendingUp className="h-4 w-4" />
            {showBestCandidates ? "Show All" : "Show Best Matches"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showBestCandidates ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <Target className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm font-semibold text-blue-900">
                  Best Matching Candidates
                </p>
                <p className="text-xs text-blue-700">
                  Ranked by skills and course compatibility
                </p>
              </div>
            </div>
            {bestCandidates.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">No applicants found</p>
              </div>
            ) : (
              bestCandidates.map((applicant) =>
                renderApplicantCard(applicant, true)
              )
            )}
          </div>
        ) : (
          <div className="w-full">
            {/* Mobile: Select Dropdown */}
            <div className="md:hidden mb-4">
              <Select
                value={activeTab}
                onValueChange={(value) => setActiveTab(value as StatusCategory)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue>
                    <span className="flex items-center gap-2">
                      {TAB_CONFIG.find((t) => t.value === activeTab)?.label}
                      <Badge variant="secondary" className="text-xs">
                        {applicantsByStatus[activeTab].length}
                      </Badge>
                    </span>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {TAB_CONFIG.map((tab) => (
                    <SelectItem key={tab.value} value={tab.value}>
                      <span className="flex items-center justify-between gap-3 w-full">
                        {tab.label}
                        <Badge variant="secondary" className="text-xs">
                          {applicantsByStatus[tab.value].length}
                        </Badge>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Desktop: Tabs */}
            <div className="hidden md:flex h-auto w-full flex-wrap gap-1 mb-6">
              {TAB_CONFIG.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`flex items-center gap-2 text-sm px-3 py-2 rounded-md transition-colors ${
                    activeTab === tab.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {tab.label}
                  <Badge
                    variant={activeTab === tab.value ? "outline" : "secondary"}
                    className={`text-xs ${activeTab === tab.value ? "border-primary-foreground/30 text-primary-foreground" : ""}`}
                  >
                    {applicantsByStatus[tab.value].length}
                  </Badge>
                </button>
              ))}
            </div>

            {/* Content - single rendering for both mobile and desktop */}
            <div className="space-y-4">
              {applicantsByStatus[activeTab].length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    No applicants in this category
                  </p>
                </div>
              ) : (
                applicantsByStatus[activeTab].map((applicant) =>
                  renderApplicantCard(applicant, false)
                )
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
