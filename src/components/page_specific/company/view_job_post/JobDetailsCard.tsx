"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Briefcase,
  Edit,
  CheckCircle2,
  XCircle,
  Building2,
} from "lucide-react";
import { CompanyFallbackSVG } from "@/components/common/fallback/ImageFallback";
import Image from "next/image";
import Location from "@/components/page_specific/explore/job-postings/sub-components/Location";
import { getJobStatusConfig } from "@/const/jobStatusConfig";
import { JobPost } from "@/types/job_post.types";

interface JobDetailsCardProps {
  jobPost: JobPost;
  totalApplicants: number;
  shortlistedCount: number;
  interviewsCount: number;
  onEditJob: () => void;
  onMarkAsFilled: () => void;
  onClosePosting: () => void;
  isUpdating: boolean;
}

export function JobDetailsCard({
  jobPost,
  totalApplicants,
  shortlistedCount,
  interviewsCount,
  onEditJob,
  onMarkAsFilled,
  onClosePosting,
  isUpdating,
}: JobDetailsCardProps) {
  const isClosed = jobPost.job_post_status_id === 6;
  const isFilled = jobPost.job_post_status_id === 5;

  return (
    <Card className="shadow-sm">
      <CardContent className="p-4 sm:p-6">
        <div className="space-y-6">
          {/* Company Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 flex-1">
              {/* Company Logo */}
              <div className="relative flex-shrink-0">
                {jobPost.company_image ? (
                  <Image
                    width={80}
                    height={80}
                    src={jobPost.company_image}
                    alt={jobPost.company_name || "Company Logo"}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover border shadow-sm"
                  />
                ) : (
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border bg-muted">
                    <CompanyFallbackSVG />
                  </div>
                )}
              </div>

              {/* Company Info & Job Title */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1 flex-wrap">
                  <h3 className="text-sm font-medium text-muted-foreground">
                    {jobPost.company_name}
                  </h3>
                  {jobPost.industry && jobPost.industry.length > 0 && (
                    <>
                      {jobPost.industry.map((ind: string, idx: number) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs hidden sm:inline-flex"
                        >
                          <Building2 className="mr-1 h-3 w-3" />
                          {ind}
                        </Badge>
                      ))}
                    </>
                  )}
                </div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-balance mb-3">
                  {jobPost.job_title}
                </h1>

                {/* Company Quick Info */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm text-muted-foreground">
                  <Location
                    barangay={jobPost.barangay}
                    city_municipality={jobPost.city_municipality}
                  />
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2 w-full sm:w-auto sm:flex-row">
              <Button
                variant="outline"
                size="sm"
                onClick={onEditJob}
                disabled={isClosed || isFilled}
                className="w-full sm:w-auto text-xs sm:text-sm"
              >
                <Edit className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onMarkAsFilled}
                disabled={isFilled || isClosed || isUpdating}
                className="w-full sm:w-auto text-xs sm:text-sm"
              >
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {isFilled ? "Filled" : "Filled"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onClosePosting}
                disabled={isClosed || isUpdating}
                className="w-full sm:w-auto text-xs sm:text-sm"
              >
                <XCircle className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {isClosed ? "Closed" : "Close"}
              </Button>
            </div>
          </div>

          {/* Job Status & Details */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              className={getJobStatusConfig(jobPost.job_post_status_id).bgColor}
            >
              {getJobStatusConfig(jobPost.job_post_status_id).label}
            </Badge>
            <Badge variant="outline">
              <Briefcase className="mr-1 h-3 w-3" />
              {jobPost.work_arrangement}
            </Badge>
            <Badge variant="outline">
              {jobPost.available_positions}{" "}
              {jobPost.available_positions === 1 ? "Position" : "Positions"}
            </Badge>
            {jobPost.job_categories.map((category: string, idx: number) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {category}
              </Badge>
            ))}
          </div>

          <Separator />

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <div className="text-center p-2 sm:p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-lg sm:text-2xl font-bold text-blue-600">
                {totalApplicants}
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1">
                Applicants
              </p>
            </div>
            <div className="text-center p-2 sm:p-4 bg-purple-50 rounded-lg border border-purple-100">
              <p className="text-lg sm:text-2xl font-bold text-purple-600">
                {shortlistedCount}
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1">Shortlisted</p>
            </div>
            <div className="text-center p-2 sm:p-4 bg-indigo-50 rounded-lg border border-indigo-100">
              <p className="text-lg sm:text-2xl font-bold text-indigo-600">
                {interviewsCount}
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1">Interviews</p>
            </div>
          </div>

          <Separator />

          {/* Job Overview */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide">
              Overview
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {jobPost.job_overview}
            </p>
          </div>

          {/* Job Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide">
                Location
              </h3>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  {jobPost.barangay}, {jobPost.city_municipality}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Requirements Section */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide">
              Requirements
            </h2>

            {/* Technical Skills */}
            {jobPost.technical_skills.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Technical Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {jobPost.technical_skills.map((skill: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Soft Skills */}
            {jobPost.soft_skills.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Soft Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {jobPost.soft_skills.map((skill: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Courses Required */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Courses Required
              </p>
              <ul className="space-y-1">
                {jobPost.courses_required.map((course: string, index: number) => (
                  <li
                    key={index}
                    className="flex gap-2 text-sm text-muted-foreground"
                  >
                    <span className="flex-shrink-0">•</span>
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Preferred Qualifications */}
            {jobPost.preferred_qualifications && (
              <div className="space-y-2 pt-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Preferred Qualifications
                </p>
                <p className="text-sm text-muted-foreground">
                  {jobPost.preferred_qualifications}
                </p>
              </div>
            )}
          </div>

          <Separator />

          {/* Responsibilities */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide">
              Responsibilities
            </h2>
            <ul className="space-y-2">
              {jobPost.job_responsibilities.map((responsibility: string, idx: number) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm text-muted-foreground"
                >
                  <span className="flex-shrink-0 mt-1">•</span>
                  <span className="leading-relaxed">{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
