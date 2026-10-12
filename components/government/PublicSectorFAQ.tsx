"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What is ZoikoRum for Governments?",
    answer:
      "ZoikoRum for Governments is the public-sector solution path for finding and engaging professional expertise with configured controls, explicit authority, connected engagement records and evidence-led oversight. It doesn’t replace a government procurement system or determine legal compliance.",
  },
  {
    question: "Does ZoikoRum guarantee government procurement compliance?",
    answer:
      "ZoikoRum provides structured controls and workflow support, but legal and regulatory compliance remains the responsibility of the public-sector team.",
  },
  {
    question: "Can government teams find vetted professionals and firms?",
    answer:
      "Yes, teams can review verified profiles, credentials, and capabilities matched against configured requirements.",
  },
  {
    question: "Can we apply our own approval requirements?",
    answer:
      "Yes, approval workflows and authority thresholds are fully buyer-defined and configured.",
  },
  {
    question: "Can reviewers collaborate without being approvers?",
    answer:
      "Reviewers contribute context and feedback without gaining contract, budget, or payment authority.",
  },
  {
    question: "How are contracts and milestones handled?",
    answer:
      "The workspace connects scopes, milestones, and status updates, linking directly to the authoritative domain without executing contracts directly.",
  },
  {
    question: "How does payment protection work for government engagements?",
    answer:
      "Payment and payout states are tracked through authoritative workflows, ensuring visibility and accountability.",
  },
  {
    question: "Can oversight users review an audit trail?",
    answer:
      "Yes, read-only oversight views provide source-linked records detailing what changed, who acted, and when.",
  },
  {
    question: "Does ZoikoRum use AI to select or approve professionals?",
    answer:
      "No. AI assists in structuring needs and summarizing records, but never decides professional eligibility or awards.",
  },
  {
    question: "Is ZoikoRum a public-sector e-procurement system?",
    answer:
      "No, ZoikoRum is a specialist expert engagement platform and does not replace statutory e-procurement systems.",
  },
  {
    question: "Can ZoikoRum support cross-border public-sector engagements?",
    answer:
      "Support depends on approved jurisdiction and availability statements configured for the engagement.",
  },
  {
    question: "How do we get started?",
    answer:
      "You can post a requirement or explore available professional profiles to evaluate your team’s needs.",
  },
] as const;

export default function PublicSectorFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Title & Subtitle */}
        <div className="lg:col-span-5 flex flex-col items-start text-left lg:sticky lg:top-24">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              Public-sector questions
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Frequently asked questions
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-sm">
            Need a deeper evaluation of governance or integration requirements?
          </p>
        </div>

        {/* Right Column: Accordion List */}
        <div className="lg:col-span-7 flex flex-col w-full border-t border-gray-200">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className="font-bold text-base sm:text-lg text-[#0E2430] group-hover:text-[#2E6945] transition-colors pr-4">
                    {item.question}
                  </span>
                  <div className="w-6 h-6 flex items-center justify-center text-gray-500 flex-shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 stroke-[2]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 stroke-[2]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-6 pr-6 text-sm sm:text-base text-gray-600 leading-relaxed">
                    <p>{item.answer}</p>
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
