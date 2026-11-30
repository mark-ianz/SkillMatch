import type { Metadata } from "next";
import Link from "next/link";
import Section, { Container } from "@/components/site/Section";
import PillLink from "@/components/site/PillLink";
import { CompanyLandingDemo, PartnershipSteps } from "@/components/site/CompanyLandingDemo";

export const metadata: Metadata = {
  title: "For companies | SkillMatch",
  description: "Post OJT openings for Quezon City University students, find applicants ranked by course and skill fit, and schedule interviews.",
  openGraph: { title: "SkillMatch for companies — host QCU interns", description: "Post OJT openings, review ranked applicants and meet QCU students." },
};

export default function CompanyLandingPage() {
  return <>
    <Section tone="ink" className="min-h-[76vh] py-[10vh] md:py-[14vh]">
        <div className="grid min-w-0 items-start gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <div className="@container min-w-0">
          <p className="type-eyebrow text-butter">For QCU partner companies</p>
          <h1 className="type-display mt-5 max-w-2xl text-[clamp(2.1rem,16cqw,9rem)]">
            Meet your next <span className="text-signal">great intern.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-bone/80">
            Post OJT roles. See applicants ranked by course and skills. Build your next team with QCU.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink href="/signup?type=company" size="lg">Register your company</PillLink>
            <PillLink href="/signin?type=company" variant="outline" size="lg">Company sign in</PillLink>
          </div>
          <p className="mt-5 text-sm text-bone/70">Partnered with Quezon City University.</p>
        </div>
        <div className="min-w-0 rounded-panel bg-cobalt p-4 sm:p-6"><CompanyLandingDemo /></div>
      </div>
    </Section>
    <Section id="how-it-works" tone="bone" contained={false} className="py-[11vh]">
      <Container><div className="grid gap-8 md:grid-cols-[.7fr_1.3fr]"><div><p className="type-eyebrow">01 / Get started</p><h2 className="type-display-md mt-3">From post to <span className="text-cobalt">people.</span></h2><p className="mt-4 max-w-sm text-muted-foreground">A clear path from company registration to your next intern.</p></div><PartnershipSteps /></div></Container>
    </Section>
    <Section id="benefits" tone="signal" contained={false} className="py-[11vh]">
      <Container><div className="grid gap-8 md:grid-cols-2 md:items-end"><div><p className="type-eyebrow">02 / Better fit</p><h2 className="type-display-md mt-3">Make every shortlist <span className="text-ink">count.</span></h2></div><p className="max-w-lg text-lg leading-relaxed">Applicants are ranked using course match (40%) and required skills (60%). Schedule online interviews with a Google Meet link generated for you.</p></div><div className="mt-10 grid gap-6 md:grid-cols-[.8fr_1.2fr]"><aside className="md:sticky md:top-28 md:self-start rounded-panel bg-butter p-6 text-ink"><p className="type-eyebrow">A clearer shortlist</p><p className="mt-4 font-display text-4xl leading-none">Course + skills.<br/>One fit score.</p><p className="mt-4 text-sm">Ranked with the same rule used in company applicant views.</p></aside><div className="grid gap-4">{[{title:"Ranked applicants",text:"A quick view of course and skill fit."},{title:"Simple stages",text:"Shortlist, hold, interview or select."},{title:"Company presence",text:"Share updates in the student feed."}].map((item) => <article key={item.title} className="min-h-36 rounded-card bg-ink p-6 text-bone"><h3 className="font-display text-2xl">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-bone/75">{item.text}</p></article>)}</div></div></Container>
    </Section>
    <Section tone="butter" contained={false} className="py-[11vh]">
      <Container><div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="type-eyebrow">03 / Build your team</p><h2 className="type-display-md mt-3 max-w-3xl">Your next OJT intake starts here.</h2><p className="mt-4 max-w-xl">For companies partnered with QCU. Start registration and submit your partnership documents for review.</p></div><PillLink href="/signup?type=company" variant="ink" size="xl" arrow>Register company</PillLink></div><p className="mt-8 border-t border-ink/20 pt-5 text-sm">Need a partnership? <Link href="https://qcu.edu.ph/contact-us/" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Contact QCU</Link></p></Container>
    </Section>
  </>;
}
