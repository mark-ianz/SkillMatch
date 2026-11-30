import type { Metadata } from "next";
import Section from "@/components/site/Section";
import PillLink from "@/components/site/PillLink";
import { AdminDemo, CompanyDemo, StudentDemo } from "@/components/about/AboutDemos";
import { COURSE_WEIGHT, SKILLS_WEIGHT, scoreMatch } from "@/lib/applicant-matching.utils";
import { DEMO_APPLICANTS, DEMO_DATA_JOB } from "@/components/site/demo/demo-fixtures";

export const metadata: Metadata = {
  title: "About",
  description:
    "SkillMatch is an OJT and internship board for Quezon City University students and QCU-partnered companies, built as a student project at QCU.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About SkillMatch",
    description:
      "An OJT board for Quezon City University: students find openings that fit their course and skills, companies see applicants ranked by fit.",
    url: "/about",
  },
};

const example = DEMO_APPLICANTS.find((a) => a.application_id === "a_a") ?? DEMO_APPLICANTS[0];
const breakdown = scoreMatch(example, DEMO_DATA_JOB);

const ROLES = [
  { n: "01", who: "Students", line: "Find openings that fit your course and skills. Apply, then track every stage.", demo: <StudentDemo /> },
  { n: "02", who: "Companies", line: "Post an opening. See applicants ranked. Schedule interviews.", demo: <CompanyDemo /> },
];

export default function AboutPage() {
  const skillShare = Math.round(breakdown.skillPoints);
  return (
    <main id="top">
      {/* Hero */}
      <Section tone="cobalt" className="pb-[9vh] pt-[11vh]">
        <p className="type-eyebrow">About</p>
        <h1 className="type-display mt-6">
          <span className="block">BUILT FOR</span>
          <span className="block text-butter">ONE SCHOOL.</span>
        </h1>
        <p className="mt-8 max-w-lg text-lg leading-snug">
          A student project at Quezon City University: the OJT board for QCU students and the companies partnered with QCU.
        </p>
      </Section>

      {/* Roles */}
      <Section tone="bone">
        <h2 className="type-display-md">
          <span className="block">THREE ROLES.</span>
          <span className="block">ONE BOARD.</span>
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {ROLES.map((r) => (
            <article key={r.n} className="min-w-0">
              <div className="flex items-baseline gap-4 border-t-2 border-ink pt-4">
                <span className="font-mono text-sm">{r.n}</span>
                <h3 className="type-title">{r.who}</h3>
              </div>
              <p className="mt-2 max-w-md text-lg leading-snug">{r.line}</p>
              <div className="mt-5">{r.demo}</div>
            </article>
          ))}
          <article className="min-w-0 lg:col-span-2">
            <div className="flex items-baseline gap-4 border-t-2 border-ink pt-4">
              <span className="font-mono text-sm">03</span>
              <h3 className="type-title">The admin</h3>
            </div>
            <p className="mt-2 max-w-md text-lg leading-snug">Reviews each company&apos;s documents, approves accounts and job posts.</p>
            <div className="mt-5">
              <AdminDemo />
            </div>
          </article>
        </div>
      </Section>

      {/* The score */}
      <Section tone="ink" className="py-[13vh]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <h2 className="type-display-md">
              <span className="block">THE SCORE</span>
              <span className="block text-signal">IS SIMPLE.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-snug text-bone/85">
              {COURSE_WEIGHT} points if your course is on the post. Up to {SKILLS_WEIGHT} for the share of its required skills on your profile.
              It&apos;s a guide; companies decide.
            </p>
          </div>
          <figure className="rounded-card border-2 border-bone/25 p-5 sm:p-7">
            <figcaption className="type-eyebrow text-bone/75">Example · {example.user_name} on {DEMO_DATA_JOB.job_title}</figcaption>
            <dl className="mt-6 grid gap-5">
              <Bar label="Course" value={breakdown.coursePoints} max={COURSE_WEIGHT} note={breakdown.courseMatched ? "On the post" : "Not on the post"} tone="bg-bone" />
              <Bar
                label="Skills"
                value={skillShare}
                max={SKILLS_WEIGHT}
                note={`${breakdown.matchedSkills.length} of ${breakdown.requiredCount} required`}
                tone="bg-signal"
              />
            </dl>
            <p className="mt-7 flex items-baseline justify-between border-t-2 border-bone/25 pt-4">
              <span className="type-eyebrow text-bone/75">Match</span>
              <span className="type-display-sm tabular-nums">{breakdown.score}%</span>
            </p>
          </figure>
        </div>
      </Section>

      {/* Partnership */}
      <Section tone="butter">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <h2 className="type-display-md">
            <span className="block">PARTNERED</span>
            <span className="block">WITH QCU.</span>
          </h2>
          <ol className="grid content-start border-t-2 border-ink">
            {[
              ["Students", "Sign up with the email on your QCU student record."],
              ["Companies", "Partner with QCU, then upload your MOU, letter of intent and business documents."],
              ["Approval", "A SkillMatch admin reviews them before a company can post."],
            ].map(([t, l]) => (
              <li key={t} className="grid gap-1 border-b-2 border-ink py-5 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-6">
                <span className="type-title">{t}</span>
                <span className="text-lg leading-snug">{l}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* CTA */}
      <Section tone="signal" className="py-[10vh]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="type-display-md">QUESTIONS?</h2>
          <div className="flex flex-wrap gap-3">
            <PillLink href="/contact" variant="ink" size="lg" arrow>
              Contact SkillMatch
            </PillLink>
            <PillLink href="/faqs" variant="outline" size="lg">
              Read the FAQs
            </PillLink>
          </div>
        </div>
      </Section>
    </main>
  );
}

function Bar({ label, value, max, note, tone }: { label: string; value: number; max: number; note: string; tone: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <dt className="type-title">{label}</dt>
        <dd className="font-mono text-sm tabular-nums">
          {value} / {max}
        </dd>
      </div>
      <div className="mt-2 h-4 overflow-hidden rounded-pill bg-bone/15" aria-hidden>
        <div className={`h-full rounded-pill ${tone}`} style={{ width: `${(value / max) * 100}%` }} />
      </div>
      <p className="mt-1.5 text-sm text-bone/75">{note}</p>
    </div>
  );
}
