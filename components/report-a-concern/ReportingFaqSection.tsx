"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const REPORTING_FAQ_ITEMS: FaqItem[] = [
  {
    question: "What should I use Report a Concern for?",
    answer:
      "Use Report a Concern for safety issues, abusive or harassing conduct, impersonation, marketplace integrity violations, or review-related safety concerns[cite: 8, 11, 15].",
  },
  {
    question: "Is submitting a report the same as proving wrongdoing?",
    answer:
      "No. Submitting a report securely records intake for review but does not constitute proof or a formal finding of a policy violation[cite: 11, 16].",
  },
  {
    question: "What if my issue is a disagreement about the engagement?",
    answer:
      "Scope, delivery, or acceptance disagreements belong in Dispute Resolution rather than general safety reporting[cite: 11, 14].",
  },
  {
    question: "What information should I avoid sharing?",
    answer:
      "Avoid sharing sensitive personal credentials, unprotected confidential details, or excessive data before safe contextual guidelines request them[cite: 12].",
  },
  {
    question: "Will the person I report see my identity or report?",
    answer:
      "No. Reports maintain strict privacy and fairness safeguards; reported parties do not gain reporter identity or restricted evidence by default[cite: 6, 14, 15].",
  },
  {
    question: "What happens after I submit?",
    answer:
      "Your report moves through structured administrative states (such as Received, Routed, and Under Review) managed by authorized reviewers[cite: 13, 14].",
  },
  {
    question: "Can I report a security issue here?",
    answer:
      "No. Security vulnerabilities, account compromise, or phishing should be reported via the Security & Disclosure / Responsible Disclosure route[cite: 14].",
  },
  {
    question: "Can I report a payment problem here?",
    answer:
      "No. Technical payment issues, disputed charges, or billing problems route through Payment Support or Payment Security[cite: 8, 13, 14].",
  },
  {
    question:
      "Will a report automatically affect someone's verification or reviews?",
    answer:
      "No. Reports are separate from professional verification and reviews; they never trigger automatic review removal or verification penalties[cite: 11, 16].",
  },
  {
    question: "Does ZoikoRum guarantee a response time or enforcement outcome?",
    answer:
      "No. No universal timing, process, or enforcement outcome is promised; handling depends on governing terms and program scope[cite: 13, 14, 16].",
  },
] as const;

export default function ReportingFaqSection() {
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
              Reporting, <br />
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
          {REPORTING_FAQ_ITEMS.map((item, index) => {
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
