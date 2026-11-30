import type { Metadata } from "next";
import { FAQsClient } from "@/components/page_specific/faqs/FAQsClient";
import { categoryId, faqCategories } from "@/const/faqs";
import Section from "@/components/site/Section";
import PillLink, { pillClass } from "@/components/site/PillLink";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers about SkillMatch for QCU students and partner companies: signing up, resumes, match scores, applications, company approval and interviews.",
  alternates: { canonical: "/faqs" },
  openGraph: {
    title: "SkillMatch FAQs",
    description: "How sign-up, match scores, applications and company approval work on SkillMatch.",
    url: "/faqs",
  },
};

export default function FAQsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((category) =>
      category.questions.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      }))
    ),
  };
  const count = faqCategories.reduce((n, c) => n + c.questions.length, 0);

  return (
    <main id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Section tone="bone" className="pb-[8vh] pt-[10vh]">
        <p className="type-eyebrow">FAQs · {count} answers</p>
        <h1 className="type-display mt-6">
          <span className="block">ASKED</span>
          <span className="block text-brand-strong">OFTEN.</span>
        </h1>
        <nav aria-label="FAQ topics" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {faqCategories.map((c) => (
              <li key={c.category}>
                <a href={`#${categoryId(c.category)}`} className={pillClass("outline", "md")}>
                  {c.category}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <FAQsClient faqCategories={faqCategories} />

      <Section tone="signal" className="py-[10vh]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="type-display-md">
            <span className="block">STILL</span>
            <span className="block">STUCK?</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <PillLink href="/contact" variant="ink" size="lg" arrow>
              Send us a message
            </PillLink>
            <PillLink href="/privacy-policy" variant="outline" size="lg">
              Privacy
            </PillLink>
            <PillLink href="/terms-of-service" variant="outline" size="lg">
              Terms
            </PillLink>
          </div>
        </div>
      </Section>
    </main>
  );
}
