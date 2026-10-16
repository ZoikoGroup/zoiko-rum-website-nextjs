"use client";

import React, { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function EngagementControlsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What are engagement controls?",
      answer:
        "Engagement controls are governed visibility checkpoints across policy, authority, trust, scope, delivery, and payment dependencies that surface current readiness and missing requirements in context[cite: 4].",
    },
    {
      question: "Are engagement controls the same as approvals?",
      answer:
        "No. Approvals represent decision authority[cite: 6], whereas engagement controls encompass seven distinct families including eligibility verification, policy rules, version tracking, milestone evidence, and payment protection[cite: 6].",
    },
    {
      question:
        "Does ZoikoRum decide whether an engagement is legally compliant?",
      answer:
        "No. ZoikoRum connects authoritative source inputs and records governance state, but does not replace legal, regulatory, or professional judgment[cite: 3].",
    },
    {
      question: "What happens when the scope changes?",
      answer:
        "Scope or contract updates trigger re-evaluation[cite: 9, 10]. Prior decisions become historical/stale so that unapproved context changes cannot silently persist[cite: 5, 9, 10].",
    },
    {
      question: "Can a control be overridden?",
      answer:
        "Only where authoritative policy explicitly supports exceptions[cite: 10, 15]. Exceptions must be scoped, authorized, reasoned, and recorded—never a universal bypass[cite: 10, 15].",
    },
    {
      question: "Does milestone acceptance automatically release payment?",
      answer:
        "Milestone evidence and acceptance drive downstream readiness[cite: 6], but actual payment execution remains governed by connected financial and payment protection controls[cite: 3, 6].",
    },
    {
      question: "Can professionals see buyer policies?",
      answer:
        "No. Professionals see only what they need to satisfy (status, currentness, and required actions) without exposing private buyer policy logic, thresholds, or rationale[cite: 11].",
    },
    {
      question: "How is AI used?",
      answer:
        "AI assists only with summaries, change highlighting, and queue ordering[cite: 1]. Responsible AI never makes approval decisions or approves exceptions[cite: 1, 2, 10, 15].",
    },
    {
      question: "Can I export engagement-control evidence?",
      answer:
        "Yes. Control decisions, version references, authority records, and audit events remain fully traceable and exportable via Records & Exports[cite: 6, 12].",
    },
    {
      question: "Are the same controls used in every market?",
      answer:
        "Control rules adapt based on active jurisdiction, participant eligibility, and organizational policy profiles, automatically re-evaluating when market contexts shift[cite: 6, 9].",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#FFFFFF] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Header & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Top Tag */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[1px] bg-[#0A6660]"></span>
                <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                  QUESTIONS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-left tracking-tight leading-[1.08] mb-10">
                Engagement Controls,{" "}
                <span className="text-[#0A6660] block">answered.</span>
              </h1>
            </div>

            {/* Contact Sales CTA Link */}
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start"
            >
              Contact Sales
              <ArrowRight className="w-4 h-4 text-[#0A6660]" />
            </a>
          </div>

          {/* Right Column: Accordion Questions List */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#E6E2D8] w-full">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="border-b border-[#E6E2D8] transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none group"
                  >
                    <span className="text-xs sm:text-sm md:text-base font-semibold text-[#1A1A1A] group-hover:text-[#0A6660] transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-7 h-7 rounded-full border border-[#E6E2D8] bg-white flex items-center justify-center flex-shrink-0 group-hover:border-[#0A6660] transition-colors">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#0A6660]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#555555] group-hover:text-[#0A6660]" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-10 text-xs sm:text-sm text-[#555555] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
