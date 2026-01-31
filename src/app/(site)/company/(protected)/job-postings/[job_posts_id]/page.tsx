"use client";

import { useParams, useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { ScheduleInterviewDialog } from "@/components/page_specific/company/view_job_post/ScheduleInterviewDialog";
import { useInterviewStore } from "@/store/InterviewStore";
import ApplicantProfileDialog from "@/components/common/ApplicantProfileDialog";
import {
  useJobPostApplications,
  useScheduleInterview,
  useUpdateCompanyStatus,
  useSelectApplicant,
  useRejectApplication,
} from "@/hooks/query/useApplications";
import { useJobPost, useUpdateJobPostStatus } from "@/hooks/query/useJobPosts";
import { ApplicationWithUserDetails } from "@/types/application.types";
import { GoBackButton } from "@/components/common/button/GoBackButton";
import { JobDetailsCard } from "@/components/page_specific/company/view_job_post/JobDetailsCard";
import { ApplicantsManagement } from "@/components/page_specific/company/view_job_post/ApplicantsManagement";
import { organizeApplicantsByStatus } from "@/lib/applicant-matching.utils";

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const job_post_id = params.job_posts_id as string;

  // Fetch job post data
  const {
    data: jobPost,
    isLoading: isLoadingJobPost,
    error: jobPostError,
  } = useJobPost(job_post_id);

  // Fetch applicants data
  const {
    data: applicants,
    isLoading,
    error,
  } = useJobPostApplications(job_post_id);

  // Mutations
  const scheduleInterviewMutation = useScheduleInterview();
  const updateStatusMutation = useUpdateCompanyStatus();
  const selectApplicantMutation = useSelectApplicant();
  const rejectApplicationMutation = useRejectApplication();
  const updateJobPostStatusMutation = useUpdateJobPostStatus();

  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] =
    useState<ApplicationWithUserDetails | null>(null);
  const [closeDialogOpen, setCloseDialogOpen] = useState(false);
  const [fillDialogOpen, setFillDialogOpen] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [profileApplicant, setProfileApplicant] =
    useState<ApplicationWithUserDetails | null>(null);
  const [selectDialogOpen, setSelectDialogOpen] = useState(false);
  const [applicantToSelect, setApplicantToSelect] = useState<string | null>(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [applicantToReject, setApplicantToReject] = useState<string | null>(null);
  const { resetForm } = useInterviewStore();

  const handleScheduleInterview = (applicant: ApplicationWithUserDetails) => {
    setSelectedApplicant(applicant);
    setScheduleDialogOpen(true);
  };

  const handleViewProfile = (applicant: ApplicationWithUserDetails) => {
    setProfileApplicant(applicant);
    setProfileDialogOpen(true);
  };

  const handleScheduleSubmit = (data: {
    type: "virtual" | "in-person";
    date: Date;
    time: string;
    meetLink?: string;
    meetingCode?: string;
    location?: string;
    notes?: string;
  }) => {
    if (!selectedApplicant) return;

    const interviewDateTime = new Date(data.date);
    const [hours, minutes] = data.time.split(":");
    interviewDateTime.setHours(parseInt(hours), parseInt(minutes));

    scheduleInterviewMutation.mutate(
      {
        application_id: selectedApplicant.application_id,
        interview_date: interviewDateTime.toISOString(),
        interview_type: data.type,
        interview_link: data.meetLink,
        interview_code: data.meetingCode,
        interview_notes: data.notes,
      },
      {
        onSuccess: () => {
          setScheduleDialogOpen(false);
          resetForm();
        },
      }
    );
  };

  const handleStatusChange = (application_id: string, status_id: number) => {
    updateStatusMutation.mutate({
      application_id,
      company_status_id: status_id as 8 | 13 | 14 | 9 | 10 | 3,
    });
  };

  const handleSelectApplicant = (application_id: string) => {
    setApplicantToSelect(application_id);
    setSelectDialogOpen(true);
  };

  const confirmSelectApplicant = () => {
    if (!applicantToSelect) return;

    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 7);

    selectApplicantMutation.mutate({
      application_id: applicantToSelect,
      offer_deadline: deadline.toISOString(),
    });
    setSelectDialogOpen(false);
    setApplicantToSelect(null);
  };

  const handleReject = (application_id: string) => {
    setApplicantToReject(application_id);
    setRejectDialogOpen(true);
  };

  const confirmReject = () => {
    if (!applicantToReject) return;

    rejectApplicationMutation.mutate({
      application_id: applicantToReject,
      rejection_reason: "Position filled / Not suitable at this time",
    });
    setRejectDialogOpen(false);
    setApplicantToReject(null);
  };

  const handleEditJob = () => {
    router.push(`/company/job-postings/${job_post_id}/edit`);
  };

  const handleClosePosting = () => {
    setCloseDialogOpen(true);
  };

  const confirmClosePosting = () => {
    updateJobPostStatusMutation.mutate({
      job_post_id,
      status_id: 6, // 6 = closed
    });
    setCloseDialogOpen(false);
  };

  const handleMarkAsFilled = () => {
    setFillDialogOpen(true);
  };

  const confirmMarkAsFilled = () => {
    updateJobPostStatusMutation.mutate({
      job_post_id,
      status_id: 5, // 5 = filled
    });
    setFillDialogOpen(false);
  };

  const applicantsByStatus = organizeApplicantsByStatus(applicants);

  // Loading state
  if (isLoading || isLoadingJobPost) {
    return (
      <div className="min-h-screen container max-w-5xl px-3 sm:px-4">
        <div className="border-b bg-white">
          <div className="py-4">
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
        <div className="py-4 sm:py-8 space-y-4 sm:space-y-6">
          <Skeleton className="h-48 sm:h-64 w-full" />
          <Skeleton className="h-64 sm:h-96 w-full" />
        </div>
      </div>
    );
  }

  // Error state
  if (error || jobPostError) {
    notFound();
  }

  // No job post found
  if (!jobPost) {
    notFound();
  }

  // Pending job posts are not accessible
  if (jobPost.job_post_status_id === 2) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container py-4 sm:py-8 px-3 sm:px-4 max-w-7xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <GoBackButton />
        </motion.div>

        {/* Job Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-4 mb-8"
        >
          <JobDetailsCard
            jobPost={jobPost}
            totalApplicants={applicantsByStatus.ALL.length}
            shortlistedCount={applicantsByStatus.SHORTLISTED.length}
            interviewsCount={applicantsByStatus.INTERVIEW_SCHEDULED.length}
            onEditJob={handleEditJob}
            onMarkAsFilled={handleMarkAsFilled}
            onClosePosting={handleClosePosting}
            isUpdating={updateJobPostStatusMutation.isPending}
          />
        </motion.div>

        {/* Applicants Management Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <ApplicantsManagement
            applicants={applicants}
            jobPost={jobPost}
            onScheduleInterview={handleScheduleInterview}
            onViewProfile={handleViewProfile}
            onStatusChange={handleStatusChange}
            onSelectApplicant={handleSelectApplicant}
            onReject={handleReject}
          />
        </motion.div>
      </main>

      <ScheduleInterviewDialog
        open={scheduleDialogOpen}
        onOpenChange={setScheduleDialogOpen}
        onSubmit={handleScheduleSubmit}
        applicantName={selectedApplicant?.user_name || ""}
        isSubmitting={scheduleInterviewMutation.isPending}
      />

      {/* Close Posting Confirmation Dialog */}
      <AlertDialog open={closeDialogOpen} onOpenChange={setCloseDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Close Job Posting?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to close this job posting? This will prevent new applications from being submitted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmClosePosting}>
              Close Posting
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Mark as Filled Confirmation Dialog */}
      <AlertDialog open={fillDialogOpen} onOpenChange={setFillDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Mark Position as Filled?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to mark this position as filled? This will indicate that all available positions have been filled.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmMarkAsFilled}>
              Mark as Filled
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Select Applicant Confirmation Dialog */}
      <AlertDialog open={selectDialogOpen} onOpenChange={setSelectDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Select This Applicant?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to select this applicant for the position? They will receive an offer with a 7-day response deadline.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setApplicantToSelect(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmSelectApplicant}>
              Select Applicant
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reject Applicant Confirmation Dialog */}
      <AlertDialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject This Applicant?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to reject this applicant? This action will notify them that their application was not successful.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setApplicantToReject(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmReject} className="bg-red-600 hover:bg-red-700">
              Reject Applicant
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Applicant Profile Dialog */}
      <ApplicantProfileDialog
        applicant={
          profileApplicant
            ? {
                first_name: profileApplicant.first_name,
                last_name: profileApplicant.last_name,
                email: profileApplicant.user_email,
                course: profileApplicant.course || "",
                student_number: profileApplicant.student_number,
                year_level: profileApplicant.year_level,
                required_hours: profileApplicant.required_hours,
                preferred_schedule: profileApplicant.preferred_schedule,
                phone_number: profileApplicant.phone_number,
                city_municipality: profileApplicant.address,
                created_at: profileApplicant.created_at,
              }
            : null
        }
        open={profileDialogOpen}
        onOpenChange={setProfileDialogOpen}
      />
    </div>
  );
}
