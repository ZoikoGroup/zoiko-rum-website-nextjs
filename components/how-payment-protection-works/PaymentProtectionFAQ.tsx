"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const PAYMENT_FAQ_ITEMS = [
  {
    question: "What does payment protection mean on ZoikoRum?",
    answer:
      "Payment protection connects supported funding, milestone, approval, release, hold, refund and payout states to the engagement they govern — ensuring buyers and professionals can see what is confirmed, what is pending and which action comes next.",
  },
  {
    question: "Does ZoikoRum always use escrow?",
    answer:
      "“Escrow” is only used where the custody structure is approved for that specific market and route, backed by formal evidence.",
  },
  {
    question: "Does accepting a milestone automatically release payment?",
    answer:
      "No. Milestone acceptance can be one release condition, but it is not itself a payment release. Accepted work and released money are different decisions.",
  },
  {
    question: "What is milestone funding?",
    answer:
      "Milestone funding is an explicit state where funds are securely deposited and locked against defined milestones, rather than treated as a mere promise or unverified redirect attempt.",
  },
  {
    question: "What happens if there is a dispute?",
    answer:
      "When a dispute opens, release and payout are paused until the authoritative dispute resolution process resolves, maintaining neutral source-backed status without assigning fault.",
  },
  {
    question: "How do refunds work?",
    answer:
      "A refund request goes through structured stages (Requested, Under review, Approved, Refunded). The final outcome depends on terms, policy, current work/payment state, and provider mechanics.",
  },
  {
    question: "When does a professional get paid?",
    answer:
      "Professionals get paid once release authorization is submitted and authoritative payout settlement is complete through the financial provider network.",
  },
  {
    question: "Are fees shown before payment?",
    answer:
      "Yes. Fee anatomy and costs are visible with authoritative values and approved source labels before commitments are finalized.",
  },
  {
    question: "Can support release or refund money for me?",
    answer:
      "Support handles verification and workflow routing according to authorized terms, provider rules, and explicit state evidence.",
  },
  {
    question: "Does payment protection guarantee I will never lose money?",
    answer:
      "No. Terms like “guaranteed” or “insured” are never published without explicit, current, scoped evidence and qualifiers.",
  },
] as const;

export default function PaymentProtectionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Link */}
        <div className="lg:col-span-4 flex flex-col items-start text-left lg:sticky lg:top-24">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
              QUESTIONS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-8">
            Payment protection,{" "}
            <span className="text-[#0B6657]">answered.</span>
          </h2>

          <div className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-[#0E2430] cursor-pointer group">
            <span>Payment Support</span>
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </div>
        </div>

        {/* Right Column: Accordion List */}
        <div className="lg:col-span-8 flex flex-col w-full">
          {PAYMENT_FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-gray-200/80 py-6 flex flex-col items-start text-left w-full"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full text-left font-bold text-base md:text-lg text-[#0E2430] focus:outline-none group cursor-pointer"
                >
                  <span className="group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-[#0E2430] shrink-0 group-hover:border-[#0B6657] group-hover:text-[#0B6657] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed pr-12">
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
