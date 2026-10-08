"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How does an SOW differ from a general contract on ZoikoRum?",
    answer:
      "A Statement of Work (SOW) defines the specific operational scope, milestones, deliverables, and acceptance criteria for a project, nested inside approved legal master terms.",
  },
  {
    question: "What happens if scope changes mid-project?",
    answer:
      "Material changes create a new numbered version (e.g., v3 to v4) showing exact diffs. Prior approvals become stale until re-approved, ensuring no unauthorized edits occur.",
  },
  {
    question: "How are signatures verified and authorized?",
    answer:
      "Signatory authority is validated against organization governance rules and identity verification before signing links are unlocked.",
  },
  {
    question: "Does ZoikoRum provide legal advice?",
    answer:
      "ZoikoRum provides contract governance, workflow automation, and marketplace infrastructure. Legal terms are provided by approved templates or participating licensed legal counsel.",
  },
];

export default function ContractFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white border-t border-b border-stone-300 py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 bg-teal-800 rounded-full" />
              <span className="text-teal-800 text-xs font-semibold font-mono uppercase tracking-wider">
                FREQUENTLY ANSWERED
              </span>
            </div>

            <h2 className="text-gray-900 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              Governance &amp;<br />contracts on<br />ZoikoRum.
            </h2>

            <p className="text-gray-600 text-base font-normal leading-7 max-w-[420px]">
              Have questions about templates, electronic signatures, or
              international compliance? Explore answers below.
            </p>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="lg:col-span-7 flex flex-col border-t border-stone-300">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className="border-b border-stone-300 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="text-gray-900 text-base sm:text-lg font-semibold leading-7 group-hover:text-teal-800 transition-colors">
                      {faq.question}
                    </span>
                    <div className="size-8 rounded-full bg-stone-100 flex items-center justify-center text-gray-700 flex-shrink-0 group-hover:bg-teal-50 group-hover:text-teal-800 transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pb-6"
                      >
                        <p className="text-gray-600 text-base font-normal leading-7 pr-8">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
