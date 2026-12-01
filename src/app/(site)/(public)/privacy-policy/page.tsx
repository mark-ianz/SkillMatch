import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/site/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What SkillMatch collects from QCU students and partner companies, why, who can see it, and where it is stored.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    url: "/privacy-policy",
    title: "SkillMatch Privacy Policy",
    description:
      "The data SkillMatch collects, who sees it, and the services it relies on (Google sign-in, Google Meet, Aiven MySQL, Vercel).",
  },
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        SkillMatch is an OJT and internship board for Quezon City University
        (QCU) students and QCU-partnered companies, built and run as a student
        project at QCU. You can reach us at{" "}
        <a href="mailto:skillmatch.qcu@gmail.com">skillmatch.qcu@gmail.com</a>.
      </p>
    ),
  },
  {
    id: "students",
    title: "What we collect from students",
    body: (
      <>
        <ul>
          <li>
            <strong>Account:</strong> your email, and a password (stored only as
            a bcrypt hash) if you set one.
          </li>
          <li>
            <strong>From QCU&apos;s student records:</strong> when you sign up,
            we check your email against a QCU student list and copy your name,
            gender, birthdate, address, phone number, college, course, expected
            graduation year and student number into your profile.
          </li>
          <li>
            <strong>Profile:</strong> anything you add or edit in onboarding and
            Settings — personal and address details, year level, skills,
            preferred schedule, required OJT hours and a profile picture.
          </li>
          <li>
            <strong>Resume:</strong> the file you upload (PDF, JPG or PNG, up to
            5&nbsp;MB).
          </li>
          <li>
            <strong>Activity:</strong> your applications and their status, saved
            jobs, companies and posts, reactions to company posts, and
            notifications.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "companies",
    title: "What we collect from companies",
    body: (
      <ul>
        <li>
          <strong>Account and profile:</strong> company name, email, phone and
          telephone numbers, address, date founded, description, industries,
          logo and cover image, and website or social links.
        </li>
        <li>
          <strong>Verification documents:</strong> MOU, letter of intent,
          company profile, business permit, mayor&apos;s permit, DTI and BIR
          registration.
        </li>
        <li>
          <strong>Activity:</strong> job posts, feed posts, applicant status
          changes and interview details (date, type, Google Meet link or
          location, and notes).
        </li>
      </ul>
    ),
  },
  {
    id: "everyone",
    title: "From everyone",
    body: (
      <ul>
        <li>
          <strong>Contact form:</strong> name, email, optional phone number,
          subject, message and whether you are a guest, student or company. If
          you are signed in, the message is linked to your account.
        </li>
        <li>
          <strong>Google sign-in:</strong> if you use Google, Google shares your
          name, email and profile picture with us. We use the email to find or
          create your account; new student accounts keep the Google profile
          picture.
        </li>
        <li>
          <strong>Browser storage:</strong> a sign-in session cookie set by
          NextAuth, and your light/dark theme choice in local storage. We
          don&apos;t use advertising or analytics trackers.
        </li>
      </ul>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <ul>
        <li>To check that a student account belongs to someone on QCU&apos;s records.</li>
        <li>
          To compute match scores: your course and skills are compared with a
          post&apos;s required courses and skills (course 40%, skills 60%).
        </li>
        <li>To let companies review applications, schedule interviews and make offers.</li>
        <li>To let the admin approve companies and job posts.</li>
        <li>To send in-app notifications and answer contact messages.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who can see your data",
    body: (
      <>
        <ul>
          <li>
            <strong>Companies you apply to</strong> see your profile, skills,
            match score and resume for that application.
          </li>
          <li>
            <strong>Students</strong> see company profiles, job posts and feed
            posts.
          </li>
          <li>
            <strong>The SkillMatch admin</strong> can see accounts, company
            documents, job posts and contact messages to run approvals and
            support.
          </li>
        </ul>
        <p>
          Uploaded files (resumes, pictures and company documents) are served
          from a direct link. Anyone who has that exact link can open the file,
          so don&apos;t share it if you don&apos;t want it seen.
        </p>
        <p>We don&apos;t sell your data or share it with advertisers.</p>
      </>
    ),
  },
  {
    id: "services",
    title: "Services we rely on",
    body: (
      <ul>
        <li>
          <strong>Vercel</strong> hosts the website.
        </li>
        <li>
          <strong>Aiven</strong> hosts the MySQL database that stores account,
          profile and activity data.
        </li>
        <li>
          <strong>Google</strong> provides sign-in (OAuth). Online interview
          links are created as Google Meet spaces through a SkillMatch Google
          account; joining a meeting is covered by Google&apos;s own terms and
          privacy policy.
        </li>
      </ul>
    ),
  },
  {
    id: "retention",
    title: "Keeping and deleting data",
    body: (
      <>
        <p>
          We keep your data while your account exists. You can edit your
          profile, skills and availability, and replace or delete your resume,
          in Settings.
        </p>
        <p>
          There is no self-serve account deletion yet. To delete your account
          and its data, email{" "}
          <a href="mailto:skillmatch.qcu@gmail.com">skillmatch.qcu@gmail.com</a>{" "}
          from the address on the account.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <p>
        Under the Philippine Data Privacy Act of 2012 you can ask to access,
        correct or delete your personal data, or object to how it is processed.
        Send requests to{" "}
        <a href="mailto:skillmatch.qcu@gmail.com">skillmatch.qcu@gmail.com</a>.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        If what we collect or how we use it changes, we&apos;ll update this
        page and the date at the top.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      eyebrow="Privacy Policy"
      title="What we keep, and"
      emphasis="why."
      summary={
        <p>
          SkillMatch stores what it needs to match QCU students with OJT
          openings: your account, profile, skills, resume and applications.
          Here is the full list.
        </p>
      }
      updated="November 29, 2026"
      sections={sections}
    />
  );
}
