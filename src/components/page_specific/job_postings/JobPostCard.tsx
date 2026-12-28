"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Briefcase, Calendar, Eye, AlertCircle, Edit } from "lucide-react";
import Link from "next/link";

interface JobPostCardProps {
  post: {
    job_post_id: string;
    job_title: string;
    job_post_status_id: number;
    work_arrangement: string;
    available_positions: number;
    created_at: string;
    total_applications: number;
    new_applications: number;
    shortlisted: number;
    interview_scheduled: number;
    selected: number;
    offer_accepted: number;
    rejected_reason?: string | null;
  };
  statusColors: Record<number, { bg: string; text: string; label: string }>;
}

export default function JobPostCard({ post, statusColors }: JobPostCardProps) {
  const statusInfo = statusColors[post.job_post_status_id] || statusColors[1];
  const isRejected = post.job_post_status_id === 3;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4 sm:p-6">
        {/* Rejection Reason Alert */}
        {isRejected && post.rejected_reason && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <div className="flex flex-col gap-4">
                <div>
                  <p className="font-semibold mb-1">Job Post Rejected</p>
                  <p className="text-sm">Reason: {post.rejected_reason}</p>
                </div>
                <Link href={`/company/job-postings/${post.job_post_id}/edit`}>
                  <Button size="sm" variant="outline" className="shrink-0 hover:text-destructive">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit & Resubmit
                  </Button>
                </Link>
              </div>
            </AlertDescription>
          </Alert>
        )}

        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            {/* Title and Status */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{post.job_title}</h3>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={`${statusInfo.bg} ${statusInfo.text} border-0`}
                  >
                    {statusInfo.label}
                  </Badge>
                  <Badge variant="outline">
                    <Briefcase className="mr-1 h-3 w-3" />
                    {post.work_arrangement}
                  </Badge>
                  <Badge variant="outline">
                    {post.available_positions}{" "}
                    {post.available_positions === 1 ? "Position" : "Positions"}
                  </Badge>
                </div>
              </div>

              {/* This only shows for active job posts */}
              {post.job_post_status_id === 1 && (
                <Link href={`/company/job-postings/${post.job_post_id}`} className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto">
                    <Eye className="mr-2 h-4 w-4" />
                    <span className="hidden sm:inline">View Details</span>
                    <span className="sm:hidden">View</span>
                  </Button>
                </Link>
              )}
            </div>

            {/* Metadata */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>
                  Posted{" "}
                  {new Date(post.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            {/* Application Stats */}
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3 pt-3">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-2 sm:p-3">
                <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">Total</p>
                <p className="text-base sm:text-lg font-bold text-blue-600">
                  {post.total_applications}
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-100 rounded-lg p-2 sm:p-3">
                <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">New</p>
                <p className="text-base sm:text-lg font-bold text-purple-600">
                  {post.new_applications}
                </p>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-2 sm:p-3">
                <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1 truncate">
                  Shortlisted
                </p>
                <p className="text-base sm:text-lg font-bold text-indigo-600">
                  {post.shortlisted}
                </p>
              </div>
              <div className="bg-cyan-50 border border-cyan-100 rounded-lg p-2 sm:p-3">
                <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1 truncate">Interviews</p>
                <p className="text-base sm:text-lg font-bold text-cyan-600">
                  {post.interview_scheduled}
                </p>
              </div>
              <div className="bg-orange-50 border border-orange-100 rounded-lg p-2 sm:p-3">
                <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">Selected</p>
                <p className="text-base sm:text-lg font-bold text-orange-600">
                  {post.selected}
                </p>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-lg p-2 sm:p-3">
                <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">Accepted</p>
                <p className="text-base sm:text-lg font-bold text-green-600">
                  {post.offer_accepted}
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
