"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is ZoikoRum for Startups?",
    answer:
      "ZoikoRum for Startups is the startup solution path for finding and engaging professional expertise for defined needs, with explicit trust signals and connected proposal, scope, contract, payment-workflow and engagement records.",
  },
  {
    question: "Is ZoikoRum a staffing or recruiting agency?",
    answer:
      "No. ZoikoRum is a governed marketplace for outcome-based professional services and advisory engagements, not temporary staffing, headcount placement, or employee leasing.",
  },
  {
    question: "What does “without permanent headcount” mean?",
    answer:
      "Startups can bring in senior, specialized expertise—such as fractional CFOs, regulatory counsel, or systems architects—for targeted project milestones without the cost, equity dilution, or commitment of full-time hiring.",
  },
  {
    question: "Does “Access top talent” mean ZoikoRum guarantees the best professionals?",
    answer:
      "ZoikoRum provides transparent verification facts, active license checks, and verifiable platform histories rather than subjective marketing claims or hidden algorithms. You evaluate and choose based on hard evidence.",
  },
  {
    question: "What kinds of professional services can startups find?",
    answer:
      "Startups can access expertise in finance, accounting, legal, regulatory compliance, technology, AI, strategic advisory, marketing, creative, and specialized cross-border consulting.",
  },
  {
    question: "How does ZoikoRum verify professionals?",
    answer:
      "We verify identity, regulatory licenses (e.g. CPA, legal bar admission), jurisdictional eligibility, and relevant credentials through authoritative third-party verification providers before professionals appear as verified.",
  },
  {
    question: "Can I post a startup requirement instead of searching?",
    answer:
      "Yes. Use the structured Need Composer to describe your desired outcome. You choose confidentiality settings and review exactly who can access your brief before it is published.",
  },
  {
    question: "How are proposals and contracts handled?",
    answer:
      "Proposals, scope definitions, milestones, and executed contracts are connected directly inside the engagement workspace. Once signed, contracts are immutable, with changes managed via versioned change requests.",
  },
  {
    question: "How does payment protection work?",
    answer:
      "Where supported, funds are allocated per agreed milestone. Release occurs only when deliverables meet defined acceptance criteria or when you approve them. Changes pause release until mutually accepted.",
  },
  {
    question: "Does ZoikoRum use AI to choose professionals for my startup?",
    answer:
      "No. AI tools assist by suggesting categories, organizing search results, and summarizing scope differences. AI never silently accepts, rejects, or matches candidates on your behalf.",
  },
  {
    question: "When should a startup use For Teams?",
    answer:
      "When multiple founders, department leads, or team members need to collaborate on shared candidate shortlists, review evaluations together, and coordinate departmental engagements from one workspace.",
  },
  {
    question: "When should a startup use For Enterprises?",
    answer:
      "When your organization grows to require formal corporate governance, strict approval matrices, SSO integration, procurement policy compliance, and cross-portfolio reporting.",
  },
];

export default function StartupFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // 1st open by default matching Figma

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-white text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Heading, Eyebrow & Subtitle */}
        <div className="lg:col-span-5 flex flex-col justify-start lg:sticky lg:top-28">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
              Questions startups ask
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-3">
            Frequently asked questions
          </h2>

          <p className="text-[#56636B] text-base md:text-[17px] font-normal leading-relaxed">
            Still deciding whether ZoikoRum fits your stage?
          </p>
        </div>

        {/* Right Column: 12 Accordion Items */}
        <div className="lg:col-span-7 divide-y divide-gray-200/90 border-t border-b border-gray-200/90">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left cursor-pointer group gap-4"
                >
                  <span className="text-base sm:text-[17px] font-semibold text-[#10212B] group-hover:text-[#0B6657] transition-colors leading-snug">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "bg-[#0B6657] text-white rotate-180"
                        : "text-[#56636B] group-hover:text-[#10212B]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-3 pr-8">
                    <p className="text-xs sm:text-[14px] text-[#56636B] leading-relaxed font-normal">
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
