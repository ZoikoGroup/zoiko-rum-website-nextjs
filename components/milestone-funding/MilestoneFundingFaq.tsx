"use client";
import React, { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "What is milestone funding?",
    answer:
      "Milestone funding connects committed funds to a specific milestone deliverable and governing scope version before work progresses.",
  },
  {
    id: 2,
    question: "Is milestone funding the same as escrow?",
    answer:
      "No. Milestone funding is not escrow by default unless explicitly provided through a legally and operationally supported live escrow payment structure.",
  },
  {
    id: 3,
    question: "How do I know a milestone is funded?",
    answer:
      "A milestone is confirmed as funded only when the authoritative financial source returns a confirmed status to the system.",
  },
  {
    id: 4,
    question: "Does funding mean the work is accepted?",
    answer:
      "No. Funding confirms that capital has been committed for the milestone; acceptance is a separate explicit step after work delivery.",
  },
  {
    id: 5,
    question: "Does funding automatically release payment?",
    answer:
      "Payment release occurs according to the agreed milestone lifecycle rules once the acceptance conditions are met.",
  },
  {
    id: 6,
    question: "What happens if the milestone amount changes?",
    answer:
      "If the amount or version changes, the existing funding state is flagged for review so stale funding cannot proceed silently.",
  },
  {
    id: 7,
    question: "Can the professional see that funding is confirmed?",
    answer:
      "Yes. Professionals receive confirmation of the active funding state without gaining access to buyer private payment credentials.",
  },
  {
    id: 8,
    question: "What if a funding payment is still processing?",
    answer:
      "The system retains a processing state until the authoritative source confirms or fails the transaction, preventing double submissions.",
  },
  {
    id: 9,
    question: "Are fees the same for every milestone?",
    answer:
      "Fees are calculated dynamically based on governing rules, currency, region, and applicable payment method estimates.",
  },
  {
    id: 10,
    question: "What if there is a dispute?",
    answer:
      "All timeline events, versions, and payment source confirmations are preserved in the durable audit record to simplify resolution.",
  },
] as const;

export default function MilestoneFundingFaq(): React.JSX.Element {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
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
              Milestone funding,{" "}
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

        {/* Right Column: Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-4 sm:py-5">
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex items-center justify-between text-left group gap-4 focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-[#111827] group-hover:text-[#0E5A44] transition-colors leading-snug">
                    {item.question}
                  </span>
                  <div className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center shrink-0 text-[#6B7280] group-hover:border-[#0E5A44] group-hover:text-[#0E5A44] transition-colors">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-3 pr-8">
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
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
