import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/page_specific/contact/ContactForm";
import Section from "@/components/site/Section";
import PillLink from "@/components/site/PillLink";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a message to the SkillMatch team about student accounts, company registration or anything else on the QCU OJT board.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact SkillMatch",
    description: "Questions about SkillMatch accounts, company registration or applications? Send the team a message.",
    url: "/contact",
  },
};

const textLink =
  "rounded-sm font-semibold underline decoration-current/40 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current";

export default function ContactPage() {
  return (
    <main id="top">
      <Section tone="signal" className="pb-[7vh] pt-[10vh]">
        <p className="type-eyebrow">Contact</p>
        <h1 className="type-display mt-6">
          <span className="block">WRITE</span>
          <span className="block">TO US.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg leading-snug">
          Messages go to the SkillMatch admin inbox. Signed in? Your details are filled in for you.
        </p>
      </Section>

      <Section tone="page" className="py-[8vh]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-12">
          <div className="min-w-0">
            <ContactForm />
          </div>

          <aside className="grid content-start gap-4">
            <div data-theme="dark" className="rounded-card bg-ink p-6 text-bone">
              <p className="type-eyebrow text-bone/75">Email</p>
              <a href="mailto:skillmatch.qcu@gmail.com" className={`${textLink} mt-3 inline-block break-all text-lg`}>
                skillmatch.qcu@gmail.com
              </a>
            </div>
            <div className="rounded-card border-2 border-foreground p-6">
              <p className="type-eyebrow text-muted-foreground">University</p>
              <p className="mt-3 leading-snug">
                Quezon City University
                <br />
                673 Quirino Highway, San Bartolome, Novaliches, Quezon City
              </p>
              <a href="https://qcu.edu.ph/contact-us/" target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 inline-flex items-center gap-1`}>
                QCU contact directory <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
            <div data-theme="light" className="rounded-card bg-butter p-6 text-ink">
              <p className="type-title">Before you write</p>
              <p className="mt-2 leading-snug">Most account and application questions are already answered.</p>
              <PillLink href="/faqs" variant="ink" className="mt-4" arrow>
                Read the FAQs
              </PillLink>
            </div>
            <p className="px-1 text-sm text-muted-foreground">
              Hiring interns?{" "}
              <Link href="/company" className={textLink}>
                SkillMatch for companies
              </Link>
            </p>
          </aside>
        </div>
      </Section>
    </main>
  );
}
