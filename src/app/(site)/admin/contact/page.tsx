"use client";

import ContactMessagesTable from "@/components/admin/ContactMessagesTable";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function AdminContactPage() {
  return (
    <div>
      <motion.div
        className="mb-6 sm:mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="mb-1 text-2xl font-bold sm:mb-2 sm:text-3xl">
          Contact Messages
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Review and manage contact form submissions from users
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Suspense fallback={<ContactMessagesSkeleton />}>
          <ContactMessagesTable />
        </Suspense>
      </motion.div>
    </div>
  );
}

function ContactMessagesSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Skeleton className="h-10 w-[150px]" />
        <Skeleton className="h-10 w-[150px]" />
      </div>
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
