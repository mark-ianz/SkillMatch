"use client";

import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { CompanyFeedPostsList } from "@/components/page_specific/company/CompanyFeedPostsList";

export default function CompanyFeedPostsPage() {
  return (
    <MainLayout className="items-center pb-20" wrapperClassName="p-4 w-full">
      <div className="container max-w-7xl mt-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">Feed Posts</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Manage your company feed posts and track engagement
            </p>
          </div>
          <Link href="/company/create-post">
            <Button size="default" className="sm:h-11 w-full sm:w-auto" variant={"default_employer"}>
              <Plus className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span className="hidden sm:inline">Create New Post</span>
              <span className="sm:hidden">New Post</span>
            </Button>
          </Link>
        </motion.div>

        {/* Posts List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <CompanyFeedPostsList />
        </motion.div>
      </div>
    </MainLayout>
  );
}
