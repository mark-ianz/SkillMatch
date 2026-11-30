"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Mail,
  Phone,
  FileText,
  MoreVertical,
  MapPin,
  CheckCircle2,
  XCircle,
  Target,
} from "lucide-react";
import { ApplicationWithUserDetails } from "@/types/application.types";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";
import { getCourseByAbbr } from "@/lib/utils";
import { getMatchBadgeColor } from "@/lib/applicant-matching.utils";

interface ApplicantCardProps {
  applicant: ApplicationWithUserDetails;
  visualTone?: "default" | "tactile";
  showMatchPercentage?: boolean;
  matchPercentage?: number;
  onScheduleInterview: (applicant: ApplicationWithUserDetails) => void;
  onViewProfile: (applicant: ApplicationWithUserDetails) => void;
  onStatusChange: (application_id: string, status_id: number) => void;
  onSelectApplicant: (application_id: string) => void;
  onReject: (application_id: string) => void;
}

export function ApplicantCard({
  applicant,
  visualTone = "default",
  showMatchPercentage = false,
  matchPercentage,
  onScheduleInterview,
  onViewProfile,
  onStatusChange,
  onSelectApplicant,
  onReject,
}: ApplicantCardProps) {
  const statusInfo =
    APPLICATION_STATUS_CONFIG[
      applicant.company_status_id as keyof typeof APPLICATION_STATUS_CONFIG
    ];
  const StatusIcon = statusInfo?.icon || FileText;
  const statusColor = statusInfo?.color || "text-gray-600";

  const handleDownloadResume = () => {
    if (!applicant.resume_path) return;

    const originalFileName =
      applicant.resume_path.split("/").pop() || "resume";
    const fileExtension = originalFileName.includes(".")
      ? originalFileName.substring(originalFileName.lastIndexOf("."))
      : "";

    const nameParts = applicant.user_name.trim().split(" ");
    const lastName = nameParts[nameParts.length - 1];
    const firstName = nameParts[0];
    const formalFileName = `${lastName}_${firstName}_Resume${fileExtension}`;

    const link = document.createElement("a");
    link.href = applicant.resume_path;
    link.download = formalFileName;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-3 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <Avatar className="h-10 w-10 sm:h-12 sm:w-12 shrink-0">
            <AvatarImage src={undefined} alt={applicant.user_name} />
            <AvatarFallback className={visualTone === "tactile" ? "bg-[#2B3CFF] text-[#F4F1EA]" : "bg-green-600 text-white"}>
              {applicant.user_name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold">{applicant.user_name}</h4>
                <p className="text-sm text-muted-foreground">
                  {getCourseByAbbr(applicant.course!) ||
                    "Course not specified"}
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onViewProfile(applicant)}>
                    View Full Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      applicant.resume_path &&
                      window.open(applicant.resume_path, "_blank")
                    }
                    disabled={!applicant.resume_path}
                  >
                    View Resume
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleDownloadResume}
                    disabled={!applicant.resume_path}
                  >
                    Download Resume
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onScheduleInterview(applicant)}
                  >
                    Schedule Interview
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      onStatusChange(applicant.application_id, 13)
                    }
                  >
                    Move to Shortlisted
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      onStatusChange(applicant.application_id, 14)
                    }
                  >
                    Put on Hold
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onSelectApplicant(applicant.application_id)}
                  >
                    Select Applicant
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-red-600"
                    onClick={() => onReject(applicant.application_id)}
                  >
                    Reject
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-3 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground min-w-0">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate max-w-[180px] sm:max-w-none">{applicant.user_email}</span>
              </div>
              {applicant.phone_number && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{applicant.phone_number}</span>
                </div>
              )}
              {applicant.address && (
                <div className="flex items-center gap-1 text-muted-foreground min-w-0 hidden sm:flex">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate max-w-[200px]">{applicant.address}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {showMatchPercentage && matchPercentage !== undefined && (
                <Badge
                  variant="outline"
                  className={`text-xs font-semibold ${visualTone === "tactile" ? "border-[#141B2D]/20 bg-[#FFD23F] text-[#141B2D]" : getMatchBadgeColor(matchPercentage)}`}
                >
                  <Target className="mr-1 h-3 w-3" />
                  {matchPercentage}% Match
                </Badge>
              )}
              {applicant.skills && (
                <Badge
                  variant="secondary"
                  className={`text-xs ${visualTone === "tactile" ? "border-[#141B2D]/15 bg-[#F4F1EA] text-[#141B2D]" : "bg-green-50 text-green-700 border-green-200"}`}
                >
                  Skills: {applicant.skills.split(",").slice(0, 3).join(", ")}
                </Badge>
              )}
              <Badge variant="outline" className={`text-xs ${statusColor}`}>
                <StatusIcon className="mr-1 h-3 w-3" />
                {statusInfo?.label || "Unknown Status"}
              </Badge>
              {applicant.application_status_id === 11 && (
                <Badge className="text-xs bg-green-600 text-white">
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  Offer Accepted
                </Badge>
              )}
              {applicant.application_status_id === 12 && (
                <Badge
                  variant="outline"
                  className="text-xs border-gray-400 text-gray-700"
                >
                  <XCircle className="mr-1 h-3 w-3" />
                  Selection Offer Declined
                </Badge>
              )}
            </div>

            {applicant.interview_date && (
              <div className="mt-2 p-2 bg-indigo-50 rounded-md border border-indigo-100">
                <p className="text-xs font-medium text-indigo-900 break-words">
                  Interview:{" "}
                  {new Date(applicant.interview_date).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </p>
                {applicant.interview_type === "virtual" &&
                  applicant.interview_link && (
                    <div className="space-y-1">
                      <a
                        href={applicant.interview_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-indigo-600 hover:underline block truncate"
                      >
                        <span className="sm:hidden">Join Meet</span>
                        <span className="hidden sm:inline">Join Google Meet</span>
                      </a>
                      {applicant.interview_code && (
                        <p className="text-xs text-muted-foreground">
                          Code:{" "}
                          <span className="font-mono font-semibold">
                            {applicant.interview_code}
                          </span>
                        </p>
                      )}
                    </div>
                  )}
              </div>
            )}

            <p className="text-xs text-muted-foreground">
              Applied on{" "}
              {new Date(applicant.applied_date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
