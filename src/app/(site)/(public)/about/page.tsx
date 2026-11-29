import type { Metadata } from "next";
import LedgerButton from "@/components/ledger/LedgerButton";
import Reveal from "@/components/ledger/Reveal";
import { Em, Eyebrow, LedgerContainer, LedgerSection } from "@/components/ledger/LedgerSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "SkillMatch is an OJT and internship board for Quezon City University students and QCU-partnered companies, built as a student project at QCU.",
  openGraph: {
    title: "About SkillMatch",
    description:
      "An OJT board for Quezon City University: students find openings that fit their course and skills, companies see applicants ranked by fit.",
  },
};

const sides = [
  {
    who: "Students",
    points: [
      "Sign up with the email on QCU's student records",
      "Add skills and upload a resume",
      "Filter openings and apply",
      "Follow each application stage",
    ],
  },
  {
    who: "Companies",
    points: [
      "Register with partnership and business documents",
      "Wait for admin approval",
      "Post openings with required courses and skills",
      "Shortlist, interview and select",
    ],
  },
  {
    who: "Admin",
    points: [
      "Review company registrations and job posts",
      "Approve or reject with a reason",
      "Read messages sent through the contact form",
    ],
  },
];

export default function AboutPage() {
  return (
    <main id="top">
      <section className="pb-6 pt-14 md:pt-24">
        <LedgerContainer>
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-balance text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl">
            An OJT board built <Em>for</Em> one university.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            SkillMatch connects Quezon City University students with
            QCU-partnered companies for on-the-job training. It started as a
            student project for Systems Integration and Architecture&nbsp;1.
          </p>
        </LedgerContainer>
      </section>

      <LedgerSection
        number="01"
        label="Who uses it"
        title={
          <>
            Three roles, <Em>one</Em> board.
          </>
        }
      >
        <div className="grid border-t border-border md:grid-cols-3">
          {sides.map((s, i) => (
            <Reveal
              key={s.who}
              delay={i * 0.06}
              className="border-b border-border py-6 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
            >
              <h3 className="text-lg font-semibold">{s.who}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 inline-block size-1 shrink-0 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </LedgerSection>

      <LedgerSection
        number="02"
        label="Matching"
        title={
          <>
            The score is <Em>simple</Em> on purpose.
          </>
        }
        intro="A course the post lists is worth 40 points. The share of the post's required skills that appear on the student's profile is worth 60. Students see which skills and courses match; companies can view their applicants ranked by the total."
      />

      <LedgerSection
        number="03"
        label="Contact"
        title="Questions or partnership requests."
        intro="For anything about SkillMatch, use the contact form. To become a QCU partner company, start with the university."
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <LedgerButton href="/contact" variant="ink" arrow>
            Contact SkillMatch
          </LedgerButton>
          <LedgerButton href="/faqs" variant="link">
            Read the FAQs
          </LedgerButton>
        </div>
      </LedgerSection>
      <div className="pb-12" />
    </main>
  );
}
