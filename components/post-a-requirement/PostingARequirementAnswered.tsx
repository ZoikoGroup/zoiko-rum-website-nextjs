"use client";

import React, { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function PostingARequirementAnswered() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question:
        "Do I need to know the exact service before I post a requirement?",
      answer:
        "No. You can describe your outcome in plain language. You do not need to pre-classify your requirement into a specific category or service upfront unless you choose to.",
    },
    {
      question: "What should I include in a requirement?",
      answer:
        "Focus on the four core pillars: Outcome (what result you need), Context (current situation), Constraints (timing, location, or essential eligibility conditions), and Evidence (necessary reference files).",
    },
    {
      question: "Is posting a requirement the same as publishing it publicly?",
      answer:
        "No. Your requirement is not shared publicly. Nothing leaves your composer session or reaches external professionals until you explicitly confirm and submit it through supported engagement workflows.",
    },
    {
      question: "Can I save a draft?",
      answer:
        "Yes. You can save your draft at any point during composition and return to refine your requirement structure or context before submitting.",
    },
    {
      question: "What happens after I submit?",
      answer:
        "Once submitted, the requirement acts as structured context to surface relevant services and qualified professionals with verified credentials and eligibility.",
    },
    {
      question: "Does ZoikoRum guarantee proposals or a match?",
      answer:
        "No. Posting a requirement helps structure your needs and initiate discovery, but it does not guarantee automatic proposals or engagement matches.",
    },
    {
      question: "Can I upload confidential files?",
      answer:
        "Only attach essential reference files. Do not include passwords, payment-card details, or unnecessary sensitive personal information in your requirement package.",
    },
    {
      question: "Can AI write the requirement for me?",
      answer:
        "You can use AI tools to help draft or polish your requirement text, but you maintain full review and editorial control over all details before submission.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Heading & Sticky CTA Link */}
          <div className="lg:col-span-5 flex flex-col justify-between items-start gap-8 lg:sticky lg:top-24">
            <div className="flex flex-col gap-6">
              {/* Top Tag */}
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[#0A6660]"></span>
                <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                  QUESTIONS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight leading-[1.08]">
                Posting a requirement,{" "}
                <span className="text-[#0A6660] font-semibold block sm:inline">
                  answered.
                </span>
              </h1>
            </div>

            {/* Start a requirement CTA */}
            <a
              href="#composer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors pt-2"
            >
              Start a requirement
              <ArrowRight className="w-4 h-4 text-[#0A6660]" />
            </a>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 border-t border-[#E6E2D8] flex flex-col w-full">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="border-b border-[#E6E2D8] transition-colors"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-6 flex items-center justify-between text-left gap-4 cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#1A1A1A] group-hover:text-[#0A6660] transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-7 h-7 rounded-full border border-[#E6E2D8] group-hover:border-[#0A6660] flex items-center justify-center flex-shrink-0 transition-colors bg-[#FBF9F5]/60">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#0A6660]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#0A6660]" />
                      )}
                    </div>
                  </button>

                  {/* Accordion Answer Content */}
                  {isOpen && (
                    <div className="pb-6 pr-8">
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {faq.answer}
                      </p>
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
