"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const VERIFICATION_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does "verified" mean on ZoikoRum?',
    answer:
      "Verification means specific trust dimensions — such as identity, credentials, or firm standing — have been checked against source-backed data with a defined state, scope, and currentness. It is never a blanket claim of suitability.",
  },
  {
    question: "What does ZoikoRum verify?",
    answer:
      "ZoikoRum verifies discrete, source-supported dimensions including individual identity, professional credentials, service eligibility, and firm/entity registration depending on the applicable market and scope.",
  },
  {
    question: "Is verified identity the same as a verified credential?",
    answer:
      "No. Identity verification confirms who the subject is, whereas credential verification checks specific licenses or degrees. Neither inherently establishes general standing or jurisdiction-wide service rights.",
  },
  {
    question:
      "Does verification mean a professional is guaranteed to be good at the work?",
    answer:
      "No. Verification confirms source-backed facts at the time of review, but ZoikoRum does not guarantee performance quality, individual competence, suitability, or specific business outcomes.",
  },
  {
    question:
      "Does verification mean a professional can provide a regulated service everywhere?",
    answer:
      "No. Verified credentials apply strictly within defined jurisdictional boundaries and regulatory scopes shown in the verification details.",
  },
  {
    question: "How do I know whether verification is current?",
    answer:
      "Every verified dimension includes a live status indicator showing whether it is current, expired, pending, or stale based on real-time checks and expiration rules.",
  },
  {
    question: "What happens if a credential expires or changes?",
    answer:
      "When a credential expires or underlying facts change, the verification state updates immediately to reflect the shift (e.g., Expired or Action Required), opening a refresh route for the professional.",
  },
  {
    question: "What if the verification source is unavailable?",
    answer:
      "If an authoritative external registry or verification source becomes temporarily unreachable, the state is marked as unavailable rather than assumed verified or failed.",
  },
  {
    question: "Are reviews part of professional verification?",
    answer:
      "No. Reviews and reputation are subjective experience signals that complement verification, but they never replace or influence official verification states.",
  },
  {
    question: "Can support manually mark me as verified?",
    answer:
      "No. Support teams cannot bypass verification authorities or manually assign verified status without valid, source-backed evidence meeting platform rules.",
  },
  {
    question: "Can buyers see my identity documents or credential scans?",
    answer:
      "No. Raw identity documents, sensitive scans, and reviewer notes remain completely private and are never exposed publicly on profiles.",
  },
  {
    question: "Does ZoikoRum guarantee a professional's work?",
    answer:
      "No. ZoikoRum provides marketplace and verification infrastructure, but does not guarantee work outcomes, professional advice, or project success.",
  },
] as const;

export default function ProfFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Title & Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Verification, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/trust/framework"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Trust Framework</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Toggle Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {VERIFICATION_FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug group-hover:text-[#0E5A44] transition-colors">
                    {item.question}
                  </h3>

                  <div
                    className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "border-[#0E5A44] bg-[#0E5A44] text-white"
                        : "border-black/15 text-[#6B7280] group-hover:border-[#0E5A44] group-hover:text-[#0E5A44]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {/* Collapsible Answer */}
                {isOpen && (
                  <div className="mt-3 pr-8">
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
