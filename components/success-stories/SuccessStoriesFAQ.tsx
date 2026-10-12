"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is a ZoikoRum Success Story?",
    answer:
      "A rights-approved account of a professional engagement that explains the challenge, engagement context, delivery and published outcome, with a label showing how each material claim is supported.",
  },
  {
    id: "faq-2",
    question: "Are all outcomes independently verified by ZoikoRum?",
    answer:
      "Specific claims checked against platform records—such as completed milestones or delivery acceptances—are labeled as verified. Claims provided directly by participants are clearly labeled as participant-reported or participant-confirmed.",
  },
  {
    id: "faq-3",
    question: "Does a success story guarantee the same result for another buyer?",
    answer:
      "No. Each engagement reflects distinct project scope, team dynamics, timeline constraints and client environments. Stories demonstrate demonstrated capability and governance rather than universal guarantees.",
  },
  {
    id: "faq-4",
    question:
      "Does appearing in a story mean a professional is verified for every service or jurisdiction?",
    answer:
      "No. Appearing in a published story only reflects the verified facts of that specific engagement. Complete, current trust status, licenses, and jurisdictional eligibility remain maintained separately on the professional's live profile.",
  },
  {
    id: "faq-5",
    question: "Can a story be anonymous?",
    answer:
      "Yes. When confidentiality or NDA restrictions require privacy, participant identities, trademarks, or proprietary specifics are sanitized or masked while retaining verifiable engagement structure and scope facts.",
  },
  {
    id: "faq-6",
    question: "Can a participant request a correction?",
    answer:
      "Yes. Any participating client, professional, or firm can submit a correction request or withdraw publication permission. If a material inaccuracy is raised, the claim or story is temporarily hidden pending review.",
  },
  {
    id: "faq-7",
    question: "Can ZoikoRum publish confidential engagement records?",
    answer:
      "Never without explicit, informed mutual consent. Confidential contractual terms, trade secrets, sensitive deliverables, and payment values remain strictly private unless granular rights are granted.",
  },
  {
    id: "faq-8",
    question: "How do I find professionals similar to those in a story?",
    answer:
      "Every published story connects to relevant service tags and capability filters. You can explore verified professionals offering matching services or submit a structured brief to receive targeted proposals.",
  },
  {
    id: "faq-9",
    question: "How can a professional be featured?",
    answer:
      "Featuring cannot be purchased and does not depend on subscription tiers or advertising fees. Stories are curated exclusively from successful, verified engagements with mutual participant approval and verified platform evidence.",
  },
];

export default function SuccessStoriesFAQ() {
  // First item open by default matching Figma
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "faq-1": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="w-full bg-[#F3F4F0] px-6 sm:px-10 lg:px-20 py-20 md:py-28">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Eyebrow, Title & Context (w: 405px in Figma) */}
        <div className="lg:col-span-5 flex flex-col items-start justify-start sticky top-28">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#0B6657] rounded-full" />
            <span className="text-sm font-semibold tracking-wide text-[#0B6657]">
              Questions about stories
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-tight text-[#10212B] mb-4">
            Frequently asked
            <br />
            questions
          </h2>

          {/* Muted Context */}
          <p className="text-[#56636B] text-base leading-relaxed">
            Looking for expertise rather than stories?
          </p>
        </div>

        {/* Right Column: FAQ Accordion List (w: 675px in Figma) */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-[#DDE0D9] border-y border-[#DDE0D9]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = !!openItems[item.id];
            return (
              <div key={item.id} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between text-left gap-4 py-1.5 focus:outline-none group cursor-pointer"
                >
                  <span className="text-base sm:text-[18px] font-semibold text-[#10212B] group-hover:text-[#0B6657] transition-colors leading-snug">
                    {item.question}
                  </span>
                  <div className="w-6 h-6 flex items-center justify-center shrink-0 transition-transform duration-200">
                    <ChevronDown
                      className={`w-4 h-4 text-[#10212B] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-2 pb-2 text-sm sm:text-base text-[#46545C] leading-relaxed">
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
