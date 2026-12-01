import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { type LegalSection } from "@/components/site/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The rules for using SkillMatch, the OJT board for Quezon City University students and QCU-partnered companies.",
  alternates: { canonical: "/terms-of-service" },
  openGraph: {
    url: "/terms-of-service",
    title: "SkillMatch Terms of Service",
    description:
      "Who can use SkillMatch, what students and companies agree to, and the limits of the service.",
  },
};

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        These terms cover your use of SkillMatch, an OJT and internship board
        for Quezon City University (QCU) built and run as a student project. By
        creating an account or using the site, you agree to them. Our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle
        your data.
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Who can use SkillMatch",
    body: (
      <ul>
        <li>
          <strong>Students:</strong> you can register only with an email that is
          on QCU&apos;s student records. Sign-up checks this automatically.
        </li>
        <li>
          <strong>Companies:</strong> you must be partnered with QCU and submit
          the requested documents. A SkillMatch admin reviews them; until the
          account is approved you can&apos;t post openings. A rejected company
          can fix its documents and resubmit.
        </li>
        <li>Anyone can read the public pages and send a message through the contact form.</li>
      </ul>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    body: (
      <ul>
        <li>You sign in with Google or with email and password. Keep your password private.</li>
        <li>Keep your details accurate. Student details copied from QCU records should match your enrollment.</li>
        <li>One person or company per account. Don&apos;t sign in as someone else.</li>
      </ul>
    ),
  },
  {
    id: "students",
    title: "If you're a student",
    body: (
      <ul>
        <li>Only list skills you actually have; they drive your match score.</li>
        <li>Upload your own resume (PDF, JPG or PNG, up to 5&nbsp;MB).</li>
        <li>
          When you apply, the company sees your profile and resume. Respond to
          interviews and offers in good faith; you can accept or decline a
          selection offer in the Application Tracker.
        </li>
      </ul>
    ),
  },
  {
    id: "companies",
    title: "If you're a company",
    body: (
      <ul>
        <li>Post only real OJT or internship openings, with accurate requirements, location and work arrangement.</li>
        <li>Use applicant data only to evaluate and contact applicants for that opening.</li>
        <li>Keep feed posts relevant and professional.</li>
        <li>Interview links and details you add are shared with the applicant.</li>
      </ul>
    ),
  },
  {
    id: "conduct",
    title: "What's not allowed",
    body: (
      <ul>
        <li>False documents, fake postings or misleading profiles.</li>
        <li>Harassment, discrimination or spam, including through the contact form.</li>
        <li>Trying to access accounts, files or data that aren&apos;t yours, or disrupting the site.</li>
      </ul>
    ),
  },
  {
    id: "moderation",
    title: "Approval and removal",
    body: (
      <p>
        The SkillMatch admin can approve, reject or disable company accounts and
        job posts, and may give a reason. We can suspend accounts that break
        these terms.
      </p>
    ),
  },
  {
    id: "matching",
    title: "Match scores",
    body: (
      <p>
        A match score is a simple calculation: 40 points for a listed course
        plus up to 60 points for the share of required skills on your profile.
        It is a guide, not a hiring decision or a guarantee. Companies make
        their own decisions.
      </p>
    ),
  },
  {
    id: "content",
    title: "Your content",
    body: (
      <p>
        You keep ownership of what you upload or write (profiles, resumes,
        posts, documents). You let SkillMatch store and display it as needed to
        run the service, for example showing your resume to companies you apply
        to.
      </p>
    ),
  },
  {
    id: "service",
    title: "The service",
    body: (
      <p>
        SkillMatch is free and provided as is. It&apos;s a student project, so
        features may change and the site may be unavailable at times. We
        aren&apos;t a party to any OJT arrangement between a student and a
        company, and we aren&apos;t responsible for a company&apos;s decisions
        or a student&apos;s conduct.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        We may update these terms. We&apos;ll change the date at the top when we
        do. Questions go to{" "}
        <a href="mailto:skillmatch.qcu@gmail.com">skillmatch.qcu@gmail.com</a>.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalDocument
      eyebrow="Terms of Service"
      title="The rules,"
      emphasis="plainly."
      summary={
        <p>
          Use SkillMatch honestly: real students, real companies, real
          openings. The details are below.
        </p>
      }
      updated="November 29, 2026"
      sections={sections}
    />
  );
}
