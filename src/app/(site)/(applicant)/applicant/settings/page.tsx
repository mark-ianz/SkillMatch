"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedTabsRoot, AnimatedTabsList, AnimatedTabsTrigger } from "@/components/ui/animated-tabs";
import { useUserSettings } from "@/hooks/query/useUserSettings";
import PersonalInfoTab from "@/components/page_specific/settings/PersonalInfoTab";
import AccountTab from "@/components/page_specific/settings/AccountTab";
import AvailabilityTab from "@/components/page_specific/settings/AvailabilityTab";
import EducationTab from "@/components/page_specific/settings/EducationTab";
import SettingsSkeleton from "@/components/page_specific/settings/SettingsSkeleton";
import useSettingsStore from "@/store/SettingsStore";

export default function ApplicantSettingsPage() {
  const { data: settings, isLoading } = useUserSettings();

  const setPersonalInfo = useSettingsStore((state) => state.setPersonalInfo);
  const setAvailability = useSettingsStore((state) => state.setAvailability);
  const setSkills = useSettingsStore((state) => state.setSkills);
  const setEducation = useSettingsStore((state) => state.setEducation);
  const setProfilePicturePreview = useSettingsStore(
    (state) => state.setProfilePicturePreview
  );

  // Initialize form states when settings are loaded
  useEffect(() => {
    if (settings) {
      setPersonalInfo({
        first_name: settings.first_name || "",
        middle_name: settings.middle_name || "",
        last_name: settings.last_name || "",
        phone_number: settings.phone_number || "",
        street_name: settings.street_name || "",
        house_number: settings.house_number || "",
        subdivision: settings.subdivision || "",
        postal_code: settings.postal_code || "",
        barangay: settings.barangay || "",
        city_municipality: settings.city_municipality || "",
      });

      setAvailability({
        preferred_schedule: settings.preferred_schedule
          ? settings.preferred_schedule.split(",")
          : [],
        required_hours: settings.required_hours || 0,
      });

      setSkills(settings.skills || []);

      setEducation({
        student_number: settings.student_number || "",
        college: settings.college || "",
        course: settings.course || "",
        year_level:
          (settings.year_level as "3rd year" | "4th year") || "3rd year",
        expected_graduation_year:
          settings.expected_graduation_year ||
          new Date().getFullYear().toString(),
      });

      setProfilePicturePreview(settings.applicant_image_path);
    }
  }, [
    settings,
    setPersonalInfo,
    setAvailability,
    setSkills,
    setEducation,
    setProfilePicturePreview,
  ]);

  if (isLoading) {
    return <SettingsSkeleton />;
  }

  const fullName = [settings?.first_name, settings?.middle_name, settings?.last_name]
    .filter(Boolean)
    .join(" ") || "User";

  return (
    <>
      {/* Mobile Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center mb-6 sm:hidden"
      >
        <div className="relative h-24 w-24 mb-3">
          {settings?.applicant_image_path ? (
            <Image
              src={settings.applicant_image_path}
              alt={fullName}
              width={96}
              height={96}
              unoptimized
              className="h-24 w-24 rounded-full object-cover border-4 border-skillmatch-primary-green"
            />
          ) : (
            <div className="h-24 w-24 rounded-full border-4 border-skillmatch-primary-green bg-skillmatch-primary-green flex items-center justify-center">
              <span className="text-ink text-2xl font-semibold">
                {fullName.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>
        <h2 className="text-lg font-semibold">{fullName}</h2>
        <p className="text-sm text-muted-foreground">{settings?.email}</p>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6"
      >
        Account Settings
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="w-full"
      >
        <AnimatedTabsRoot defaultValue="personal" className="space-y-4 w-full">
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <AnimatedTabsList className="inline-flex w-max sm:grid sm:w-full sm:grid-cols-4">
              <AnimatedTabsTrigger value="personal" className="text-xs sm:text-sm px-3 sm:px-4">Personal</AnimatedTabsTrigger>
              <AnimatedTabsTrigger value="account" className="text-xs sm:text-sm px-3 sm:px-4">Account</AnimatedTabsTrigger>
              <AnimatedTabsTrigger value="availability" className="text-xs sm:text-sm px-3 sm:px-4">Availability</AnimatedTabsTrigger>
              <AnimatedTabsTrigger value="education" className="text-xs sm:text-sm px-3 sm:px-4">Education</AnimatedTabsTrigger>
            </AnimatedTabsList>
          </div>

          <PersonalInfoTab />
          <AccountTab />
          <AvailabilityTab />
          <EducationTab />
        </AnimatedTabsRoot>
      </motion.div>
    </>
  );
}
