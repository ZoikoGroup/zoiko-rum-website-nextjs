"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface CareersFaqItem {
  question: string;
  answer: string;
}

const CAREERS_FAQ_ITEMS: CareersFaqItem[] = [
  {
    question: "Where can I see open roles?",
    answer:
      "All active public opportunities are listed directly in our Current Opportunities section, powered by the live role registry.",
  },
  {
    question: "How do I apply?",
    answer:
      "Applications must be submitted through the official application links provided for each role within the live registry list.",
  },
  {
    question: "Does ZoikoRum offer remote work?",
    answer:
      "Work mode specifications (Remote, Hybrid, or On-site) are determined on a per-role basis per approved People team policies.",
  },
  {
    question: "What benefits are offered?",
    answer:
      "Benefits and workplace details vary by employing entity, role location, and jurisdiction, as published in official role disclosures.",
  },
  {
    question: "What is the hiring process?",
    answer:
      "Interview stages appear only when Recruiting approves them, typically progressing through application review, initial conversation, assessment, and decision.",
  },
  {
    question: "Can you sponsor a visa or relocate me?",
    answer:
      "Sponsorship and relocation eligibility depend strictly on the employing corporate entity, role level, and regional immigration requirements.",
  },
  {
    question: "Who employs ZoikoRum candidates?",
    answer:
      "Candidates are employed by Zoiko Tech Inc. or its affiliated legal entities, distinct from independent marketplace service providers.",
  },
  {
    question: "How can I request an accommodation?",
    answer:
      "Applicants needing disability or religion-related accommodations can submit requests through the contact pathway specified during the application process.",
  },
  {
    question: "How do I know a role is official?",
    answer:
      "Official positions are exclusively rendered from source-controlled registry links and published under Zoiko Tech Inc. channels.",
  },
];

export default function CareersFaqSection() {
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
        {/* Left Column: Heading & Link */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Careers, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <div>
            <Link
              href="#open-roles-list"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
            >
              <span>Current roles</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Accordion Questions List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {CAREERS_FAQ_ITEMS.map((item, index) => {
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

                {/* Accordion Content */}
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
