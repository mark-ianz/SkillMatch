import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/page_specific/contact/ContactForm";
import { Em, Eyebrow, LedgerContainer } from "@/components/ledger/LedgerSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a message to the SkillMatch team about student accounts, company registration or anything else on the QCU OJT board.",
  openGraph: {
    title: "Contact SkillMatch",
    description:
      "Questions about SkillMatch accounts, company registration or applications? Send the team a message.",
  },
};

const linkClass =
  "rounded-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ContactPage() {
  return (
    <main id="top" className="pb-20 md:pb-28">
      <section className="pb-10 pt-14 md:pb-14 md:pt-24">
        <LedgerContainer>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-balance text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl">
            Write to <Em>us</Em>.
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Messages go to the SkillMatch admin inbox. Signed in? We fill in
            your details for you.
          </p>
        </LedgerContainer>
      </section>

      <LedgerContainer>
        <div className="grid gap-12 border-t border-rule pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <ContactForm />
          </div>

          <aside className="space-y-8 text-sm lg:col-span-4">
            <div>
              <Eyebrow>Email</Eyebrow>
              <a href="mailto:skillmatch.qcu@gmail.com" className={`${linkClass} mt-2 inline-block break-all text-base`}>
                skillmatch.qcu@gmail.com
              </a>
            </div>
            <div>
              <Eyebrow>University</Eyebrow>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Quezon City University
                <br />
                673 Quirino Highway, San Bartolome, Novaliches, Quezon City
              </p>
              <a
                href="https://qcu.edu.ph/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} mt-2 inline-flex items-center gap-1`}
              >
                QCU contact directory
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
            <div className="border-t border-border pt-6">
              <Eyebrow>Before you write</Eyebrow>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Most account and application questions are in the{" "}
                <Link href="/faqs" className={linkClass}>
                  FAQs
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </LedgerContainer>
    </main>
  );
}
