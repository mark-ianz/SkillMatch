import type { Metadata } from "next";
import Landing from "@/components/landing/Landing";

export const metadata: Metadata = {
  title: { absolute: "SkillMatch — OJT matching for QCU students" },
  description:
    "The OJT board for Quezon City University students. Every post shows how it fits your course and skills. Apply and track every stage in one place.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SkillMatch — your skills, matched",
    description: "OJT openings for QCU students, scored against your course and skills.",
    url: "/",
  },
};

export default function ApplicantLandingPage() {
  return <Landing />;
}
