"use client";

import AuthTabs from "@/components/auth/AuthTabs";
import React, { useState } /* , { Suspense } */ from "react";
import signup_general from "@/images/auth/signup_general.jpg";
import signin_general from "@/images/auth/signin_general.jpg";
import { usePathname, useSearchParams } from "next/navigation";
/* import { Skeleton } from "@/components/ui/skeleton"; */
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export default function LayoutContent() {
  const pathName = usePathname();
  const searchQuery = useSearchParams();

  const isApplicant = searchQuery.get("type") === "applicant";
  const isSignup = pathName.includes("signup");
  const [isExpanded, setIsExpanded] = useState(false);

  const imageSrc = isSignup ? signup_general : signin_general;

  const tagline = isApplicant
    ? "Find an OJT that fits your course and skills."
    : "Meet QCU interns ranked by fit.";
  const description = isApplicant
    ? "Sign up with the email on your QCU student record."
    : "For companies partnered with Quezon City University.";

  const benefits = isApplicant
    ? [
        { title: "Match scores", description: "Each post shows how your course and skills line up." },
        { title: "Filters that matter", description: "Course, location, work arrangement, industry and category." },
        { title: "Application tracker", description: "See every stage, from Applied to Offer." },
        { title: "Notifications", description: "Hear when a company updates your application." },
      ]
    : [
        { title: "Ranked applicants", description: "Course match 40%, required skills 60%." },
        { title: "Applicant stages", description: "Shortlist, hold, interview and select." },
        { title: "Google Meet interviews", description: "Generate a Meet link when you schedule online." },
        { title: "Admin-approved accounts", description: "Upload your documents; an admin reviews them." },
      ];

  return (
    <div className="ledger flex flex-col md:flex-row">
      <div
        className="relative hidden md:flex items-start w-1/2 overflow-hidden bg-cover bg-center justify-center pt-20"
        style={{ backgroundImage: `url(${imageSrc.src})` }}
      >
        {/* flat ink overlay (no gradients) */}
        <div className="absolute inset-0 bg-[#141B2D]/80" />

        <AnimatePresence mode="wait">
          <motion.div
            key={`${isApplicant}-${isSignup}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 max-w-md px-8 text-[#F6F2EA]"
          >
            <p className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em]">{tagline}</p>
            <p className="mt-3 text-sm text-[#F6F2EA]/75">{description}</p>

            {/* Benefits Accordion */}
            <motion.div
              className="mt-8 overflow-hidden"
              initial={false}
            >
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex cursor-pointer gap-2 rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5502E]"
                aria-expanded={isExpanded}
              >
                <span className="text-sm font-medium">
                  See what&apos;s included
                </span>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-4 space-y-4 mt-4">
                      {benefits.map((benefit, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex gap-3"
                        >
                          <div className="mt-0.5">
                            <Check className="w-4 h-4 text-[#E5502E]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              {benefit.title}
                            </p>
                            <p className="text-xs text-[#F6F2EA]/70 mt-0.5">
                              {benefit.description}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full md:w-1/2 min-h-dvh flex flex-col bg-background">
        <AuthTabs />
      </div>
    </div>
  );
}

/* export default function Layout() {
  return (
    <Suspense
      fallback={
        <MainLayout className="items-center justify-center -mt-10">
          <div className="container min-w-7xl max-w-7xl flex">
            <div className="relative flex items-end w-1/2 rounded-l-md overflow-hidden bg-muted justify-center pb-14 h-[600px]">
              <div className="relative z-20 max-w-md text-center space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-6 w-4/5 mx-auto" />
              </div>
            </div>

            <div className="w-full md:w-1/2 bg-background rounded-r-md p-8">
              <div className="space-y-6">
                <Skeleton className="h-10 w-48" />
                <div className="space-y-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </div>
        </MainLayout>
      }
    >
      <LayoutContent />
    </Suspense>
  );
} */
