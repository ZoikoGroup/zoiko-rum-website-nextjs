"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Who can apply to become a professional on ZoikoRum?",
    answer:
      "ZoikoRum is designed for eligible independent professionals and professional-services firms across supported categories. Availability and requirements can vary by service, market and jurisdiction.",
  },
  {
    question: "Is joining ZoikoRum an employment application?",
    answer:
      "No. Submitting an application to ZoikoRum is a request to list and offer professional services on the platform, not an application for employment or direct hiring by ZoikoRum.",
  },
  {
    question: "What does verification mean?",
    answer:
      "Verification confirms specific source-backed facts, such as identity, credentials, licenses, or professional standing. Results are displayed as verified statuses without disclosing underlying private documents.",
  },
  {
    question: "Can professional-services firms apply?",
    answer:
      "Yes, both individual professionals and professional-services firms can apply. Firm applications allow you to represent organizational capabilities and team structures.",
  },
  {
    question: "What information becomes public?",
    answer:
      "Public details include your headline, summary, category, capability tags, location at approved precision, work mode, and offered services. Contact info and raw verification documents remain strictly private.",
  },
  {
    question: "Can I offer regulated professional services?",
    answer:
      "Yes, provided you complete the relevant credential and professional standing checks required for regulated categories in your targeted markets.",
  },
  {
    question: "Does ZoikoRum guarantee work or income?",
    answer:
      "No. ZoikoRum provides the platform and structure to present your services to prospective buyers, but does not promise or guarantee engagement volume or financial income.",
  },
  {
    question: "How do pricing and availability appear?",
    answer:
      "Depending on your category, you can display hourly rates, starting project prices, or request-for-quote options alongside your current real-time availability status.",
  },
  {
    question: "What happens after I submit?",
    answer:
      "Your submission enters the readiness review stage. You will receive an application reference and can track pending verification items directly from your application workspace.",
  },
  {
    question: "Can I edit my profile after approval?",
    answer:
      "Yes. You can update availability, rates, and service details anytime. Any changes to credential-sensitive fields may trigger a quick re-verification step before publishing.",
  },
  {
    question: "What are Professional Tiers?",
    answer:
      "Professional Tiers reflect accumulated verified experience, track record, and completed platform engagements over time.",
  },
  {
    question: "How does ZoikoRum use AI in professional onboarding?",
    answer:
      "AI tools assist with profile discovery and summarization. ZoikoRum does not use AI for automated rejection or eligibility decisions; all verification checks are deterministically evaluated.",
  },
] as const;

export default function ProfessionalFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading */}
        <div className="lg:col-span-4 flex flex-col items-start text-left lg:sticky lg:top-24">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Questions about joining
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.1] tracking-tight text-[#0E2430]">
            Frequently asked questions
          </h2>
        </div>

        {/* Right Column: FAQ Accordion List */}
        <div className="lg:col-span-8 flex flex-col w-full">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-gray-300/70 py-6 flex flex-col items-start text-left w-full"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full text-left font-bold text-base md:text-lg text-[#0E2430] focus:outline-none group"
                >
                  <span className="group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span className="p-1 rounded-full text-[#0E2430] shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed pr-8">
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
