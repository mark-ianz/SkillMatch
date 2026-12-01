"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  AnimatedTabsRoot,
  AnimatedTabsList,
  AnimatedTabsTrigger,
  AnimatedTabsContent,
} from "@/components/ui/animated-tabs";
import { SigninForm } from "@/components/auth/SigninForm";
import { SignupForm } from "@/components/auth/SignupForm";
import ErrorAlert from "@/components/common/ErrorAlert";
import { getAuthError, getAuthStatus, AuthError } from "@/lib/auth-errors";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function AuthTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const type = searchParams.get("type") || "applicant";
  const errorParam = searchParams.get("error");
  const statusParam = searchParams.get("status");

  const [authError, setAuthError] = useState<AuthError | null>(null);

  const isSignupRoute = pathname?.includes("/signup");
  const isSigninRoute = pathname?.includes("/signin");

  useEffect(() => {
    // Check for error or status in URL params
    if (errorParam) {
      setAuthError(getAuthError(errorParam));
    } else if (statusParam) {
      setAuthError(getAuthStatus(statusParam));
    } else {
      setAuthError(null);
    }
  }, [errorParam, statusParam]);

  function handleTabChange(value: string) {
    // update query param 'type' and preserve pathname
    const params = new URLSearchParams(searchParams.toString());
    params.set("type", value);
    // Clear error/status params when changing tabs
    params.delete("error");
    params.delete("status");
    router.push(`${pathname}?${params.toString()}`);
  }
  return (
    <AnimatedTabsRoot
      onValueChange={handleTabChange}
      defaultValue={type}
      className="mx-auto w-full max-w-2xl rounded-panel border border-border bg-background p-2 shadow-xl md:p-4"
    >
      <TabContentLayout value="applicant" authError={authError}>
        <AnimatedFormContainer>
          {isSignupRoute && <SignupForm mode="applicant" />}
          {isSigninRoute && <SigninForm mode="applicant" />}
        </AnimatedFormContainer>
      </TabContentLayout>

      <TabContentLayout value="company" authError={authError}>
        <AnimatedFormContainer>
          {isSignupRoute && <SignupForm mode="company" />}
          {isSigninRoute && <SigninForm mode="company" />}
        </AnimatedFormContainer>
      </TabContentLayout>
    </AnimatedTabsRoot>
  );
}

function TabList() {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatedTabsList className="grid h-12 w-full grid-cols-2 rounded-pill bg-muted p-1">
      <AnimatedTabsTrigger
        className="cursor-pointer rounded-pill text-foreground data-[state=active]:text-bone"
        activeBgColor="bg-ink"
        disableMotion={reduceMotion ?? false}
        value="applicant"
      >
        Applicant
      </AnimatedTabsTrigger>
      <AnimatedTabsTrigger
        className="cursor-pointer rounded-pill text-foreground data-[state=active]:text-bone"
        activeBgColor="bg-ink"
        disableMotion={reduceMotion ?? false}
        value="company"
      >
        Company
      </AnimatedTabsTrigger>
    </AnimatedTabsList>
  );
}

function TabContentLayout({
  children,
  value,
  authError,
}: {
  children: React.ReactNode;
  value: "applicant" | "company";
  authError: AuthError | null;
}) {
  return (
    <AnimatedTabsContent
      value={value}
      className="flex h-full flex-col space-y-4 p-2 sm:p-4"
    >
      <TabList />
      {authError && <ErrorAlert error={authError} />}

      {children}
    </AnimatedTabsContent>
  );
}

function AnimatedFormContainer({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}
        className="flex min-h-[28rem] items-center py-2 sm:py-4"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
