"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How does ZoikoRum work?",
    answer:
      "ZoikoRum connects the professional-services journey, from describing a need and discovering relevant expertise through proposals, contracting, delivery, supported payment protection and completion records.",
  },
  {
    question: "Do I need to post a requirement to use ZoikoRum?",
    answer:
      "No. You can directly search, compare, and shortlist professionals, or post a requirement if you prefer to have qualified professionals submit proposals against your needs.",
  },
  {
    question: "What does ZoikoRum verify?",
    answer:
      "ZoikoRum verifies identity, corporate standing, credentials, and jurisdictional licenses using independent validation and explicit verification tiers.",
  },
  {
    question: "How are proposals and scope handled?",
    answer:
      "Proposals are versioned and collaborative. Both parties agree on deliverables, milestones, payment terms, and acceptance criteria before executing the agreement.",
  },
  {
    question: "How do contracts and approvals work?",
    answer:
      "Contracts reflect agreed scope and pricing, routed through internal approval workflows and signed with legally binding digital signatures.",
  },
  {
    question: "How does payment protection work?",
    answer:
      "Milestone payments are deposited into protected escrow accounts and released to professionals only upon verifiable acceptance of agreed deliverables.",
  },
  {
    question: "What happens if the scope changes?",
    answer:
      "Either party can initiate a governed change order. Changes must be formally reviewed and approved before the contract and milestones update.",
  },
  {
    question: "What happens if there is a dispute?",
    answer:
      "A structured resolution protocol is triggered with full access to engagement history, milestones, deliverables, and audit evidence to reach an objective resolution.",
  },
  {
    question: "Can professionals and firms use ZoikoRum?",
    answer:
      "Yes. Independent practitioners, specialized boutiques, and large consulting firms can publish capabilities, accept invitations, and manage governed client engagements.",
  },
  {
    question: "Can ZoikoRum support cross-border engagements?",
    answer:
      "Yes. ZoikoRum accounts for cross-border compliance, tax residency, foreign exchange, and multi-currency milestone funding.",
  },
  {
    question: "Does AI choose the professional or approve the engagement?",
    answer:
      "No. AI assists in translation, matching factors, and structuring scope, but human buyers and authorized signers retain 100% control over selection and approval.",
  },
];

export default function HowItWorksFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/60">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Header (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-start">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#0B6657] font-semibold text-xs sm:text-sm tracking-wide">
              — How it works questions
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0D1C27] leading-[1.15]">
            Frequently asked<br />
            questions
          </h2>
        </div>

        {/* Right Column: Accordion (8 cols) */}
        <div className="lg:col-span-8 divide-y divide-gray-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5 first:pt-0 last:pb-0">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 py-2 focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-[17px] font-semibold text-[#0D1C27] group-hover:text-[#0B6657] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0B6657]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-2.5 pb-2 text-sm sm:text-[15px] text-[#5A6A78] leading-relaxed">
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
    </section>
  );
}
