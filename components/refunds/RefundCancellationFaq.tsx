"use client"
import React, { useState } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Can I cancel a ZoikoRum engagement?",
    answer:
      "Yes, engagements can be cancelled according to the governing contract terms and active milestone status. Cancellation applies to remaining unstarted scope.",
  },
  {
    question: "Does cancellation automatically mean I get a refund?",
    answer:
      "No. Cancellation is a change to remaining scope, whereas a refund requires separate evaluation of payment state, approved milestones, and governing terms.",
  },
  {
    question: "What happens if work has already been delivered or accepted?",
    answer:
      "Accepted work remains valid and unchanged in the engagement record. Only unstarted or pending milestone scope is eligible for cancellation adjustments.",
  },
  {
    question: "What if the buyer and professional disagree?",
    answer:
      "Contested delivery or acceptance is preserved and routed to formal dispute resolution with all relevant evidence and audit trails secured.",
  },
  {
    question: "How long will a refund take?",
    answer:
      "Refund processing times vary depending on the payment provider, settlement pathway, and source financial institution confirmation.",
  },
  {
    question: "Who approves a cancellation or refund request?",
    answer:
      "Only designated governing roles and budget owners have the authority to approve cancellation or refund actions.",
  },
  {
    question: "Can ZoikoRum AI decide whether I get a refund?",
    answer:
      "No. AI tools assist with impact previews and transparency, but all refund outcomes and approvals are governed strictly by authorized terms and human review.",
  },
  {
    question: "Are cancellation and refund rules the same everywhere?",
    answer:
      "No. Cancellation and refund rights, fees, and availability vary by engagement, supported market, program, and jurisdiction.",
  },
] as const;

export default function RefundCancellationFaq(): React.JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Support Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Subtitle Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight mb-8">
              Refund & cancellation,{" "}
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          {/* Payment Support Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group"
          >
            <span>Payment Support</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Right Column: Accordion List with Answers */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-4 sm:py-5">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer"
                >
                  <span
                    className={`text-base sm:text-lg font-bold transition-colors ${isOpen ? "text-[#0E5A44]" : "text-[#111827] group-hover:text-[#0E5A44]"}`}
                  >
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full border border-black/15 flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-[#0E5A44] border-[#0E5A44] text-white" : "text-[#6B7280]"}`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-3 pr-12 animate-fadeIn">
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
