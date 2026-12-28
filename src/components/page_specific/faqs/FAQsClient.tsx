"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Section, { type BlockTone } from "@/components/site/Section";
import { categoryId } from "@/const/faqs";

/** Each category is its own colour block. */
const CATEGORY_TONES: BlockTone[] = ["ink", "butter", "bone", "cobalt", "page"];


export interface FAQQuestion {
  id: string;
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

export interface FAQCategory {
  category: string;
  questions: FAQQuestion[];
}

interface FAQsClientProps {
  faqCategories: FAQCategory[];
}

export function FAQsClient({ faqCategories }: FAQsClientProps) {
  const [openItem, setOpenItem] = useState<string>("");

  useEffect(() => {
    // Open and scroll to the question named in the URL hash (e.g. #forgot-password)
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const exists = faqCategories.some((c) => c.questions.some((q) => q.id === hash));
      if (!exists) return;
      setOpenItem(hash);
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [faqCategories]);

  return (
    <>
      {faqCategories.map((category, ci) => {
        const tone = CATEGORY_TONES[ci % CATEGORY_TONES.length];
        return (
          <Section key={category.category} tone={tone} id={categoryId(category.category)} aria-labelledby={`faq-cat-${ci}`} className="scroll-mt-[var(--header-h)] py-[9vh]">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-14">
              <div>
                <p className="type-eyebrow">{String(ci + 1).padStart(2, "0")} / {String(faqCategories.length).padStart(2, "0")}</p>
                <h2 id={`faq-cat-${ci}`} className="type-display-sm mt-4 text-balance">
                  {category.category}
                </h2>
              </div>
              <Accordion type="single" collapsible className="border-t-2 border-current" value={openItem} onValueChange={setOpenItem}>
                {category.questions.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id} id={faq.id} className="scroll-mt-[calc(var(--header-h)+2rem)] border-b-2 border-current">
                    <AccordionTrigger className="rounded-none py-6 text-left font-display text-[clamp(1.2rem,2.2vw,1.8rem)] font-extrabold leading-tight tracking-[-0.01em] [font-variation-settings:'wdth'_82] hover:no-underline focus-visible:ring-2 focus-visible:ring-current [&>svg]:size-6 [&>svg]:text-current">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="max-w-2xl pb-6 text-lg leading-snug">
                      {faq.answer}
                      {faq.link && (
                        <>
                          {" "}
                          <Link
                            href={faq.link.href}
                            target={faq.link.href.startsWith("http") ? "_blank" : undefined}
                            rel={faq.link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="rounded-sm font-semibold underline decoration-current/40 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                          >
                            {faq.link.label}
                          </Link>
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Section>
        );
      })}
    </>
  );
}
