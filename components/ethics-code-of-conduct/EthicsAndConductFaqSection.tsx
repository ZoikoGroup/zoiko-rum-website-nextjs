"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface EthicsFaqItem {
  question: string;
  answer: string;
}

const ETHICS_FAQ_ITEMS: EthicsFaqItem[] = [
  {
    question: "Is this page the Terms of Service?",
    answer:
      "No. This page outlines behavioral expectations and governance principles. Contractual terms, remedies, and legally binding obligations are set forth separately in the Terms of Service.",
  },
  {
    question: "Does ZoikoRum certify that professionals are ethical?",
    answer:
      "No. ZoikoRum provides source-backed verification for identity, licenses, and credentials. Character, individual ethics, and work quality remain independent professional attributes.",
  },
  {
    question: "Does a report mean someone broke the code?",
    answer:
      "No. A report or concern is a logged intake signal, not a finding of misconduct. Investigatory outcomes and fact evaluations remain strictly within their owning source process.",
  },
  {
    question: "Can enterprise policies add requirements?",
    answer:
      "Yes. Enterprise organizations can configure scoped policy overlays for their engagements, provided they remain explicitly labeled and distinct from baseline marketplace rules.",
  },
  {
    question: "Can AI decide whether someone violated the code?",
    answer:
      "No. AI tools assist only with organizing, summarizing, or classifying incoming information. Consequential decisions and misconduct findings require human authority review.",
  },
  {
    question: "What if a professional duty differs by jurisdiction?",
    answer:
      "Applicable legal, regulatory, and professional duties stay attached to their governing source domain. Local jurisdictional constraints supersede generic platform expectations.",
  },
  {
    question: "Where can I report a safety or integrity concern?",
    answer:
      "Safety, impersonation, or integrity issues should be submitted directly via the 'Report a Concern' specialist route to ensure secure and permissioned handling.",
  },
  {
    question: "What happens after a concern is reported?",
    answer:
      "The logged concern is routed to the designated authority process, where facts are reviewed under strict least-privilege access before any outcome is published.",
  },
];

export default function EthicsAndConductFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="ethics-faq"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Navigation Link */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Ethics & <br />
              conduct, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <div>
            <Link
              href="#principles"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
            >
              <span>Core principles</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {ETHICS_FAQ_ITEMS.map((item, index) => {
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

                {/* Accordion Answer Content */}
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
