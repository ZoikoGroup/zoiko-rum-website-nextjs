"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const REVIEWS_FAQ_ITEMS: FaqItem[] = [
  {
    question: "What do reviews mean on ZoikoRum?",
    answer:
      "Reviews represent verified marketplace experience evidence recorded through approved ZoikoRum workflows. They describe specific engagement contexts and serve as one input among several when evaluating a professional or firm.",
  },
  {
    question: "Are reviews the same as verification?",
    answer:
      "No. Reviews capture user-submitted experience feedback, whereas Professional Verification represents independent identity checks, legal standing, and official credential confirmations.",
  },
  {
    question: "What does “No reviews yet” mean?",
    answer:
      "“No reviews yet” is a neutral state indicating that no visible authoritative reviews exist in the current scope. It does not imply low quality, unrated penalties, or failed verification.",
  },
  {
    question: "How is a rating calculated?",
    answer:
      "Ratings are calculated strictly according to the active Reviews & Reputation methodology version. The platform never invents aggregate averages or applies unapproved UI weighting.",
  },
  {
    question: "Can a review be disputed?",
    answer:
      "Yes. If there is a factual disagreement or a policy concern regarding review content, parties can initiate the formal Dispute Resolution or Review Moderation pathways.",
  },
  {
    question: "Does a good rating guarantee quality?",
    answer:
      "No. Historical reviews reflect past marketplace interactions and do not constitute a legal guarantee or warranty for future engagements.",
  },
  {
    question: "Do reviews affect search ranking?",
    answer:
      "Search algorithms may consume approved reputation signals under separate governance rules, but no explicit placement or ranking formula is promised.",
  },
  {
    question: "Can a professional remove a review?",
    answer:
      "No. Professionals cannot unilaterally delete reviews. Content can only be updated or moderated through authoritative policy routes such as formal disputes or policy violations.",
  },
  {
    question: "Can I report abusive or unsafe review content?",
    answer:
      "Yes. Content involving impersonation, harassment, or marketplace integrity violations can be reported directly via the Report a Concern channel.",
  },
] as const;

export default function ReviewsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Header & Trust Framework Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Reviews, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/trust-framework"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Trust Framework</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {REVIEWS_FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug group-hover:text-[#0E5A44] transition-colors">
                    {item.question}
                  </h3>

                  <div
                    className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "border-[#0E5A44] bg-[#0E5A44] text-white"
                        : "border-black/15 text-[#6B7280] group-hover:border-[#0E5A44] group-hover:text-[#0E5A44]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {/* Collapsible Answer Pane */}
                {isOpen && (
                  <div className="mt-3 pr-8">
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
