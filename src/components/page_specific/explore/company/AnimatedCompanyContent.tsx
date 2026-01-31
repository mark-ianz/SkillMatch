"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CompanyProfile } from "./CompanyProfile";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { JobPostPreview } from "../job-postings/JobPostPreview";
import { CompanyPostPreview } from "../../company_post/CompanyPostPreview";
import { Card } from "@/components/ui/card";
import type { CompanyProfile as CompanyProfileType } from "@/types/company.types";
import type { JobPost } from "@/types/job_post.types";
import type { CompanyPost } from "@/types/company_post.types";
import { GoBackButton } from "@/components/common/button/GoBackButton";

interface AnimatedCompanyContentProps {
  company_profile: CompanyProfileType;
  job_posted: JobPost[];
  company_posts: CompanyPost[];
}

export function AnimatedCompanyContent({
  company_profile,
  job_posted,
  company_posts,
}: AnimatedCompanyContentProps) {
  return (
    <div className="gap-6 sm:gap-10 flex flex-col items-center w-full max-w-5xl px-4 sm:px-6">
      {/* Back Button & Profile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4 w-full"
      >
        <GoBackButton />

        {/* Company Profile Card */}
        <CompanyProfile
          isFullView
          className="p-4 sm:p-10 w-full"
          company={company_profile}
        />
      </motion.div>

      {/* Job Posts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="space-y-4 grow w-full"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Available Positions
          </h2>
          <Badge variant="secondary" className="text-sm font-medium px-4 py-2 w-fit">
            {job_posted.length} Opening{job_posted.length !== 1 ? "s" : ""}
          </Badge>
        </div>

        {job_posted.length > 0 ? (
          <ScrollArea className="h-96">
            <div className="grid grid-cols-1 gap-4 py-1">
              {job_posted.map((job, index) => (
                <motion.div
                  key={job.job_post_id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link href={"/view/job-postings/" + job.job_post_id}>
                    <JobPostPreview job={job} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div>
            <Card className="p-8 sm:p-12 text-center">
              <p className="text-muted-foreground">
                {company_profile.company_name} has no openings available at the
                moment.
              </p>
            </Card>
          </div>
        )}
      </motion.div>

      {/* Company Posts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="space-y-4 grow w-full"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Company Updates
          </h2>
          <Badge variant="secondary" className="text-sm font-medium px-4 py-2 w-fit">
            {company_posts.length} Post{company_posts.length !== 1 ? "s" : ""}
          </Badge>
        </div>

        {company_posts.length > 0 ? (
          <ScrollArea className="h-96">
            <div className="grid grid-cols-1 gap-4 py-1">
              {company_posts.map((post, index) => (
                <motion.div
                  key={post.post_id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link href={"/view/feed/" + post.post_id}>
                    <CompanyPostPreview post={post} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div>
            <Card className="p-8 sm:p-12 text-center">
              <p className="text-muted-foreground">
                {company_profile.company_name} hasn&apos;t posted any updates yet.
              </p>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  );
}
