"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    <div className="space-y-14">
      {faqCategories.map((category, ci) => (
        <section key={category.category} aria-labelledby={`faq-cat-${ci}`}>
          <div className="grid gap-4 border-t border-rule pt-5 md:grid-cols-12 md:gap-8">
            <h2
              id={`faq-cat-${ci}`}
              className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground md:col-span-3"
            >
              <span className="text-brand-strong">{String(ci + 1).padStart(2, "0")}</span>
              <span aria-hidden> — </span>
              {category.category}
            </h2>
            <Accordion
              type="single"
              collapsible
              className="md:col-span-9"
              value={openItem}
              onValueChange={setOpenItem}
            >
              {category.questions.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  id={faq.id}
                  className="scroll-mt-24 border-b border-border first:-mt-4"
                >
                  <AccordionTrigger className="rounded-sm py-5 text-left text-base font-semibold hover:no-underline hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-ring md:text-lg [&>svg]:text-muted-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {faq.answer}
                    {faq.link && (
                      <>
                        {" "}
                        <Link
                          href={faq.link.href}
                          target={faq.link.href.startsWith("http") ? "_blank" : undefined}
                          rel={faq.link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="rounded-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
        </section>
      ))}
    </div>
  );
}
