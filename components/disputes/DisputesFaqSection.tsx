"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const DISPUTES_FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Dispute Resolution on ZoikoRum?",
    answer:
      "Dispute Resolution is a structured, policy-governed workflow designed to resolve disagreements regarding scope, delivery, or acceptance of an active engagement based on verified source records[cite: 11].",
  },
  {
    question: "Is opening a dispute the same as finding someone at fault?",
    answer:
      "No[cite: 8]. Opening a dispute is simply an administrative case state to review facts neutrally[cite: 8, 13]. An open case is not itself a finding of fault or a policy penalty[cite: 8, 13].",
  },
  {
    question: "Does a dispute automatically freeze payment?",
    answer:
      "A dispute can affect payment states by placing an authoritative hold where supported, but it remains separate from payment system execution[cite: 13].",
  },
  {
    question: "Does ZoikoRum always use mediation?",
    answer:
      "No. Mediation or assisted resolution is only applied where supported by the specific program, jurisdiction, or applicable governing terms[cite: 12, 14]. Direct resolution pathways are prioritized first[cite: 12, 14].",
  },
  {
    question: "What evidence can be used?",
    answer:
      "Parties respond with referenced engagement records and statement-of-work milestones first[cite: 12, 14]. Direct document uploads are requested only when required by the case reviewer[cite: 12].",
  },
  {
    question: "Can support decide my dispute?",
    answer:
      "Cases are evaluated strictly by authorized reviewers operating under established platform governance policies rather than arbitrary support opinions[cite: 12, 13].",
  },
  {
    question: "What happens to payment after a resolution?",
    answer:
      "Once an authorized outcome is recorded, downstream payment execution and system records update accordingly[cite: 12, 13].",
  },
  {
    question: "Are disputes shown publicly on professional profiles?",
    answer:
      "No. Dispute proceedings are private to the involved parties and authorized reviewers, avoiding unverified public bias[cite: 6, 14].",
  },
  {
    question: "Is a dispute the same as reporting a safety concern?",
    answer:
      "No. Harassment, impersonation, or platform safety concerns belong in the Report a Concern channel[cite: 8, 11, 15], whereas disputes specifically address engagement delivery and contract facts[cite: 11].",
  },
  {
    question:
      "Does Dispute Resolution replace legal advice or external rights?",
    answer:
      "No. Dispute Resolution provides platform contract reconciliation and does not replace professional legal advice or statutory legal rights.",
  },
] as const;

export default function DisputesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="disputes-faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Header & Process Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Disputes, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="#how-the-process-works"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>How Dispute Resolution Works</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {DISPUTES_FAQ_ITEMS.map((item, index) => {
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
