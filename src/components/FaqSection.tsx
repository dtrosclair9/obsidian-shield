"use client";

// Client component — keyboard-accessible accordion + automatic FAQPage JSON-LD.
// Pages NEVER hand-code FAQ schema — FaqSection owns it.
//
// Accessibility guarantees:
//   - Each trigger is a <button> (native keyboard focus + Enter/Space activation)
//   - aria-expanded reflects open/closed state
//   - Answer panel has role="region" and is associated to its button via aria-labelledby
//   - Open/closed state is conveyed by aria-expanded on the trigger button
//   - Collapsed panels use max-h-0/overflow-hidden (not display:none) so CSS
//     transitions work; aria-hidden is intentionally NOT set on the region

import { useState } from "react";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import type { FAQ } from "@/data/site";

interface FaqSectionProps {
  faqs: FAQ[];
  heading?: string;
}

export function FaqSection({ faqs, heading = "Frequently Asked Questions" }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex((prev) => (prev === i ? null : i));
  }

  return (
    <>
      {/* Auto-emit FAQ schema — pages never hand-code this */}
      <JsonLd data={faqSchema(faqs)} />

      <div className="w-full">
        {heading && (
          <h2 className="chrome-heading text-3xl md:text-4xl lg:text-5xl mb-10 lg:mb-14">
            {heading}
          </h2>
        )}

        <dl className="divide-y divide-obsidian-elevated">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-btn-${i}`;

            return (
              <div key={faq.q} className="py-1">
                <dt>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left text-chrome font-display uppercase tracking-wide text-base md:text-lg hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian transition-colors duration-150"
                  >
                    <span>{faq.q}</span>
                    {/* Chevron icon — rotates when open */}
                    <span
                      aria-hidden="true"
                      className={`flex-shrink-0 w-5 h-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-violet"
                      >
                        <path d="M5 7.5L10 12.5L15 7.5" />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="pb-6 text-chrome-dim leading-relaxed font-body text-base md:text-lg">
                    {faq.a}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </>
  );
}
