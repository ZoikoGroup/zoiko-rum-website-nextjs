"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What are ZoikoRum's key features?",
    answer:
      "A connected system: discovery, trust and verification, scope and proposals, contracts and approvals, milestones and acceptance, supported payment protection, governance, records, responsible AI assistance and jurisdiction-aware operation.",
  },
  {
    question: "How does ZoikoRum verify professionals?",
    answer:
      "Through multi-dimensional checks covering identity, qualifications, jurisdiction licensing, and regulatory standing, presented as verifiable evidence dimensions rather than a single paid badge.",
  },
  {
    question: "Does ZoikoRum support contracts and statements of work?",
    answer:
      "Yes. Statements of Work (SOW) are digitally versioned and signed, defining deliverables, milestone acceptance criteria, payment terms, and governing rules before work begins.",
  },
  {
    question: "How does payment protection work?",
    answer:
      "Payment protection holds milestone funds securely through regulated partners, release-gated upon review and explicit acceptance of deliverables against the agreed Statement of Work.",
  },
  {
    question: "What happens if a project changes?",
    answer:
      "Scope modifications, additional milestones, and fee adjustments are managed via governed change orders, requiring mutual agreement and leaving an auditable version history.",
  },
  {
    question: "What records does ZoikoRum keep?",
    answer:
      "A comprehensive engagement dossier including proposal versions, signed agreements, milestone submissions, acceptance timestamps, payment confirmations, and dispute logs.",
  },
  {
    question: "Does ZoikoRum use AI to choose professionals?",
    answer:
      "No. AI tools assist with discovery, skills taxonomy translation, and matching explanations, but clients retain complete human authority over talent selection and hiring decisions.",
  },
  {
    question: "Can enterprises use ZoikoRum?",
    answer:
      "Yes. Enterprise tiers provide organization-wide policy profiles, custom approval workflows, role-based access, SSO/SCIM provisioning, and consolidated billing.",
  },
  {
    question: "Can professionals and firms join?",
    answer:
      "Yes. Independent professionals and professional service firms can apply to create verified profiles at no cost, with zero seller-side commission in the proposed launch market.",
  },
  {
    question: "Is ZoikoRum available globally?",
    answer:
      "ZoikoRum supports cross-border engagements across major jurisdictions worldwide with jurisdiction-aware compliance, currency settlement, and local regulatory disclosure.",
  },
];

export default function FeaturesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#0B6657]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Key features questions
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0D1C27] tracking-tight leading-[1.1]">
            Frequently asked<br />questions
          </h2>
        </div>

        {/* Right Column: FAQ Accordion (7 cols) */}
        <div className="lg:col-span-7 divide-y divide-gray-200">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full text-left font-bold text-sm sm:text-base text-[#0D1C27] focus:outline-none group cursor-pointer"
                >
                  <span className="group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span className="text-gray-500 shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-3 text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed pr-6">
                    {item.answer}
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
