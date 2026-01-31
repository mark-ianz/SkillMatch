"use client";

import MainLayout from "@/components/layout/MainLayout";
import RenderSteps from "@/components/page_specific/onboarding/RenderSteps";
import Image from "next/image";
import ErrorArray from "@/components/common/ErrorArray";
import { cn, getStepDetails } from "@/lib/utils";
import TextLogo from "@/components/global/TextLogo";
import { useEffect, useState } from "react";
import useOnboardingStore from "@/store/onboarding/shared.onboarding.store";
import { steps, employer_steps } from "@/const/steps";

interface OnboardingClientLayoutProps {
  children: React.ReactNode;
  type: "applicant" | "employer";
}

export default function OnboardingClientLayout({
  children,
  type,
}: OnboardingClientLayoutProps) {
  const currentStep = useOnboardingStore((state) => state.currentStep);
  const errors = useOnboardingStore((state) => state.error);

  const [currentStepDetails, setCurrentStepDetails] = useState(
    getStepDetails(currentStep, type)
  );

  const totalSteps = type === "employer" ? employer_steps.length : steps.length;

  // update current step details when currentStep changes
  useEffect(() => {
    setCurrentStepDetails(getStepDetails(currentStep, type));
  }, [currentStep, type]);

  return (
    <MainLayout className="items-center" wrapperClassName="w-full px-3 sm:px-6">
      <div className="flex flex-col lg:flex-row container border rounded-md shadow-md min-h-[600px] max-w-7xl">
        <div
          className={cn(
            "lg:w-1/3 shrink-0 rounded-t-md lg:rounded-l-md lg:rounded-tr-none",
            type === "applicant"
              ? " bg-skillmatch-primary-green "
              : " bg-skillmatch-primary-blue"
          )}
        >
          <div className="flex flex-col gap-4 py-4 px-4 lg:py-10 lg:px-10">
            <div className="flex flex-col gap-4 lg:gap-12">
              <div className="flex items-center justify-between lg:block">
                <TextLogo />
                {/* Mobile step indicator */}
                <div className="flex items-center gap-2 lg:hidden">
                  {Array.from({ length: totalSteps }, (_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-2 h-2 rounded-full transition-colors",
                        i + 1 <= currentStep
                          ? "bg-skillmatch-light"
                          : "bg-skillmatch-light/30"
                      )}
                    />
                  ))}
                </div>
              </div>
              <p className="text-lg lg:text-2xl text-skillmatch-light flex flex-col">
                Step {currentStep} of {totalSteps}
                <span className="text-xs lg:text-sm">
                  {currentStepDetails?.description}
                </span>
              </p>
            </div>
            <div className="hidden lg:block">
              <RenderSteps type={type} />
            </div>
          </div>
        </div>
        <div className="grow p-4 lg:p-10 flex flex-col gap-4 lg:gap-6">
          <div className="flex flex-col">
            <div className="flex items-center justify-end">
              <Image
                width={75}
                height={75}
                src="/logo/SkillMatch.png"
                alt="SkillMatch Logo"
                className="w-12 h-12 sm:w-16 sm:h-16 lg:w-[75px] lg:h-[75px]"
              />
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl">{currentStepDetails?.title}</p>
          </div>
          <ErrorArray error={errors} />
          {children}
        </div>
      </div>
    </MainLayout>
  );
}
