"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function StatementsOfWorkFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "What is a statement of work on ZolkoRum?",
      answer:
        "A Statement of Work (SOW) on ZolkoRum defines the structured scope, deliverables, responsibilities, and acceptance context for a specific engagement. It establishes a clear, versioned agreement between buyers and professionals without requiring manual re-keying of data.",
    },
    {
      question: "How is a SOW different from the contract?",
      answer:
        "The contract establishes the overarching legal and commercial terms, while the SOW defines the operational execution details—such as specific deliverables, milestones, and daily responsibilities. The SOW references commercial terms rather than recalculating them.",
    },
    {
      question: "Can a SOW be created from a proposal?",
      answer:
        "Yes. Supported proposal context can be carried forward directly into a draft SOW. This eliminates redundant typing and ensures full continuity from initial requirement to final agreement.",
    },
    {
      question: "Can I use a custom SOW?",
      answer:
        "ZolkoRum supports flexible SOW templates depending on jurisdiction and service configuration. Where permitted, custom scope structures and custom attachments can be incorporated into the baseline draft.",
    },
    {
      question: "What should a SOW contain?",
      answer:
        "A comprehensive SOW contains ten core sections: Engagement Summary, Scope (Included/Excluded), Deliverables, Responsibilities, Dependencies/Assumptions, Milestone References, Commercial References, Attachments, Version/Change History, and Readiness Projections.",
    },
    {
      question: "How are SOW changes handled?",
      answer:
        "Changes are proposed in a successor draft while the active baseline remains unchanged and governing. Once approved by all required actors, the successor is activated as the new baseline while preserving prior version history.",
    },
    {
      question: "Do approvals carry over when the SOW changes?",
      answer:
        "When material scope dimensions change in a successor draft, policy, approval, and signature dependencies are automatically re-evaluated to maintain governance and prevent unvetted modifications.",
    },
    {
      question: "How do milestones relate to the SOW?",
      answer:
        "Milestones are defined and referenced within the SOW for target windows and acceptance criteria, but their runtime execution (status changes, evidence upload, and release triggers) takes place within the Milestones workflow.",
    },
    {
      question: "How does payment relate to the SOW?",
      answer:
        "The SOW provides a neutral reference to the pricing model, currency, and payment protection terms established in the commercial agreement—it never calculates fees or taxes directly within the SOW.",
    },
    {
      question:
        "Does ZolkoRum provide legal advice or guarantee that a SOW is enforceable?",
      answer:
        "No. ZolkoRum provides infrastructure and operational tools, not legal, tax, or accounting advice. Legal requirements and enforceability vary by jurisdiction, and users should resolve eligibility and policy needs accordingly.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Heading Section */}
        <div className="lg:col-span-5 flex flex-col sticky top-12">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              QUESTIONS
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-md leading-[1.1]">
            Statements of Work,{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              answered.
            </span>
          </h1>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col w-full border-t border-[#E6E2D8]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-[#E6E2D8] transition-colors duration-150"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-6 flex items-center justify-between text-left gap-4 group focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#1A1A1A] group-hover:text-[#0A6660] transition-colors duration-150">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-[#E6E2D8] flex items-center justify-center flex-shrink-0 group-hover:border-[#0A6660] transition-colors duration-150">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#0A6660]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#555555] group-hover:text-[#0A6660]" />
                    )}
                  </div>
                </button>

                {/* Answer Content */}
                {isOpen && (
                  <div className="pb-6 pr-12 text-sm text-[#555555] leading-relaxed animate-fadeIn">
                    {faq.answer}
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
