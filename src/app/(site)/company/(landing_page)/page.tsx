import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/site/Section";
import PillLink from "@/components/site/PillLink";
import RankStage from "@/components/company-landing/RankStage";
import CompanyLandingClient from "@/components/company-landing/CompanyLandingClient";
import { MeetSection, ShortlistSection, StepsSection } from "@/components/company-landing/sections";

export const metadata: Metadata = {
  title: "For companies",
  description:
    "Post OJT openings for Quezon City University students. See applicants ranked by course and skill fit, and schedule interviews with a Google Meet link.",
  alternates: { canonical: "/company" },
  openGraph: {
    title: "SkillMatch for companies: host QCU interns",
    description: "Post OJT openings, see applicants ranked by course and skills, and meet QCU students.",
    url: "/company",
  },
};

export default function CompanyLandingPage() {
  return (
    <CompanyLandingClient>
      <RankStage />
      <StepsSection />
      <ShortlistSection />
      <MeetSection />
      <Section tone="butter" className="py-[11vh]">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <h2 className="type-display-md">
            <span className="block">YOUR NEXT</span>
            <span className="block">INTAKE STARTS HERE.</span>
          </h2>
          <PillLink href="/signup?type=company" variant="ink" size="xl" arrow>
            Register company
          </PillLink>
        </div>
        <p className="mt-8 border-t-2 border-ink pt-5 text-base">
          For companies partnered with QCU. Not a partner yet?{" "}
          <Link href="https://qcu.edu.ph/contact-us/" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
            Contact QCU
          </Link>
        </p>
      </Section>
    </CompanyLandingClient>
  );
}
