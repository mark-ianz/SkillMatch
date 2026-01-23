"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Applicants Management</CardTitle>
          <Button
            variant={showBestCandidates ? "default" : "outline"}
            size="sm"
            onClick={() => setShowBestCandidates(!showBestCandidates)}
            className="flex items-center gap-2"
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
          <Tabs defaultValue="ALL" className="w-full">
            <TabsList className="h-auto w-full">
              <TabsTrigger value="ALL" className="flex items-center gap-2">
                All
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.ALL.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="APPLIED"
                className="flex items-center gap-2"
              >
                Applied
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.APPLIED.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="SHORTLISTED"
                className="flex items-center gap-2"
              >
                Shortlisted
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.SHORTLISTED.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="ON_HOLD" className="flex items-center gap-2">
                On Hold
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.ON_HOLD.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="INTERVIEW_SCHEDULED"
                className="flex items-center gap-2"
              >
                Interview
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.INTERVIEW_SCHEDULED.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="SELECTED"
                className="flex items-center gap-2"
              >
                Selected
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.SELECTED.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="OFFER_ACCEPTED"
                className="flex items-center gap-2"
              >
                Accepted
                <Badge variant="secondary">
                  {applicantsByStatus.OFFER_ACCEPTED.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="OFFER_DECLINED"
                className="flex items-center gap-2"
              >
                Declined
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.OFFER_DECLINED.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="REJECTED"
                className="flex items-center gap-2"
              >
                Rejected
                <Badge variant="secondary" className="ml-1">
                  {applicantsByStatus.REJECTED.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            {(Object.keys(applicantsByStatus) as StatusCategory[]).map(
              (status) => (
                <TabsContent
                  key={status}
                  value={status}
                  className="mt-6 space-y-4"
                >
                  {applicantsByStatus[status].length === 0 ? (
                    <div className="text-center py-12">
                      <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                      <p className="text-muted-foreground">
                        No applicants in this category
                      </p>
                    </div>
                  ) : (
                    applicantsByStatus[status].map((applicant) =>
                      renderApplicantCard(applicant, false)
                    )
                  )}
                </TabsContent>
              )
            )}
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}
