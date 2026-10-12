"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What are ZoikoRum Professional Tiers?",
    answer:
      "Professional Tiers are a framework for presenting approved marketplace standing for eligible professionals or firms. Exact tier labels, criteria, benefits and availability come from the active ZoikoRum tier program.",
  },
  {
    id: "faq-2",
    question: "Is a Professional Tier the same as verification?",
    answer:
      "No. Verification confirms verified facts—such as authentic identity, licenses, insurance, or qualifications—and remains authoritative. A tier is a separate standing that reflects criteria groups, but never replaces or merges with individual verification records.",
  },
  {
    id: "faq-3",
    question: "Does a higher tier guarantee better work?",
    answer:
      "No. A tier is one contextual signal of approved standing and past platform engagement, not a guarantee of outcome, fit, quality, or perfection for your specific scope. Buyers should evaluate proposals, verification, and experience directly.",
  },
  {
    id: "faq-4",
    question: "How do I move to another tier?",
    answer:
      "You progress by meeting all criterion groups defined for the next tier in the active program. When your verifiable records qualify, your status is evaluated without hidden shortcuts.",
  },
  {
    id: "faq-5",
    question: "Can my tier change?",
    answer:
      "Yes. Tiers are re-evaluated based on defined policy intervals or when source evidence changes (e.g., renewed credentials, engagement updates, or policy adjustments). Changes are always explainable and transparent.",
  },
  {
    id: "faq-6",
    question: "Can I correct information that affects my tier?",
    answer:
      "Yes. You can submit a correction directly from your workspace. Corrections go to the authoritative data owner, and your tier re-evaluates once the record is updated.",
  },
  {
    id: "faq-7",
    question: "Does my tier determine whether I can offer a regulated service?",
    answer:
      "No. Eligibility to offer regulated services is strictly governed by verified professional licenses, regulatory jurisdiction, and compliance checks, never by your marketplace tier.",
  },
  {
    id: "faq-8",
    question: "Can I pay for a higher tier?",
    answer:
      "No. Tier standing is earned strictly through verified criteria and objective records. Paid membership plans or subscriptions are disclosed separately and never buy higher tier standing.",
  },
  {
    id: "faq-9",
    question: "How does ZoikoRum use AI with tiers?",
    answer:
      "AI assists by explaining tier status in plain language and summarizing criteria changes. AI never assigns tiers, downgrades standing, verifies credentials, or decides eligibility.",
  },
  {
    id: "faq-10",
    question: "Can buyers see my tier?",
    answer:
      "Yes, buyers see an approved tier indicator alongside your verification chips on your public profile, with a direct link explaining what the tier means.",
  },
];

export default function ProfessionalTiersFAQ() {
  const [openIds, setOpenIds] = useState<string[]>(["faq-1"]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[405px_675px] gap-12 lg:gap-14 items-start justify-between">
        {/* Left Column: Eyebrow, Heading & Subtitle (Exact Figma specs: no button) */}
        <div className="flex flex-col items-start max-w-[405px]">
          <div className="flex items-center gap-2.5 mb-3.5">
            <span className="w-5 h-[2px] bg-[#0B6657]" />
            <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
              Questions about tiers
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.09] tracking-tight text-[#10212B] mb-3.5">
            Frequently asked
            <br />
            questions
          </h2>

          <p className="text-[#56636B] text-base leading-[1.5]">
            Have a question about your own tier?
          </p>
        </div>

        {/* Right Column: Accordion List (Exact 675px container) */}
        <div className="w-full max-w-[675px] border-t border-[#DDE0D9]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="border-b border-[#DDE0D9] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[69px] flex items-center justify-between py-5 text-left group cursor-pointer transition-colors"
                >
                  <span className="text-base sm:text-[18px] font-semibold text-[#10212B] leading-[1.35] group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <motion.div
                      animate={{ rotate: isOpen ? 0 : 180 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="w-3 h-2 flex items-center justify-center"
                    >
                      <Image
                        src="/images/professional-tiers/chevron-down.svg"
                        alt="Toggle FAQ"
                        width={12}
                        height={7}
                        className="w-[12px] h-[7px]"
                      />
                    </motion.div>
                  </div>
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
                      <p className="text-[16px] text-[#46545C] leading-[1.5] pb-6 pr-6">
                        {item.answer}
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
