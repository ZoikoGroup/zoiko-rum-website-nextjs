"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const FIND_FAQ_ITEMS = [
  {
    question: "What is Find Professionals on ZoikoRum?",
    answer:
      "Find Professionals is ZoikoRum’s marketplace for searching and comparing professional expertise. Results can show service focus, location and service geography, explicit trust facts, availability and commercial context where supported.",
  },
  {
    question: 'What does "Verified experts" mean?',
    answer:
      "Verified experts are professionals or firms who have completed source-backed verification checks for identity, qualifications, credentials, or regulatory status.",
  },
  {
    question: "How do I search for a professional?",
    answer:
      "You can search using natural language descriptions of your requirements or browse directly by category, capabilities, location, and service scope.",
  },
  {
    question: "How are search results ranked?",
    answer:
      "Search results prioritize explicit match quality, eligibility, and verified capabilities. There are no hidden quality scores or automatic bias algorithms.",
  },
  {
    question: "Can I filter by credentials or verification?",
    answer:
      "Yes. You can filter results specifically by active licenses, identity verification status, insurance coverage, or specific jurisdictional eligibility.",
  },
  {
    question: "Can I compare professionals?",
    answer:
      "Yes. You can shortlist candidates and compare their capabilities, trust facts, rates, availability, and engagement records side-by-side in a private comparison table.",
  },
  {
    question: "Can I see prices?",
    answer:
      "Depending on the service category, professionals display hourly rates, starting project fees, or request-for-quote options on their profile.",
  },
  {
    question: "What if there are no results?",
    answer:
      "If no exact matches appear, the system suggests safe filter relaxations or allows you to post a custom requirement for relevant professionals to review.",
  },
  {
    question: "Does ZoikoRum guarantee the professional I choose?",
    answer:
      "No. ZoikoRum provides transparent trust facts and verified data points to inform your evaluation, but final terms and selection remain between buyer and professional.",
  },
  {
    question: "Does AI choose professionals for me?",
    answer:
      "No. AI tools assist in interpreting your search criteria and summarizing profile data, but never silently pick, reject, or rank candidates on your behalf.",
  },
  {
    question: "Can professional eligibility differ by location?",
    answer:
      "Yes. A professional’s physical base, service reach, and regulatory eligibility are distinct attributes tracked per jurisdiction.",
  },
] as const;

export default function FindFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading */}
        <div className="lg:col-span-4 flex flex-col items-start text-left lg:sticky lg:top-24">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Questions about finding professionals
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.1] tracking-tight text-[#0E2430]">
            Frequently asked questions
          </h2>
        </div>

        {/* Right Column: Accordion List */}
        <div className="lg:col-span-8 flex flex-col w-full">
          {FIND_FAQ_ITEMS.map((item, index) => {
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
