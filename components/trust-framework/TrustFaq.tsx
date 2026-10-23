"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const TRUST_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does "vetted" mean on ZoikoRum?',
    answer:
      "Vetted means specific, source-backed trust signals (such as identity, active credentials, or service eligibility) have been evaluated for a defined scope. It is not a blanket badge or a universal guarantee.",
  },
  {
    question: "Does ZoikoRum verify every professional in the same way?",
    answer:
      "No. Verification methods, source availability, and required dimensions vary depending on the professional's discipline, market, service tier, and jurisdictional requirements.",
  },
  {
    question: "Is a verified identity the same as a verified credential?",
    answer:
      "No. Verified identity checks confirm who the individual is. A verified credential confirms a specific license, registration, or degree. Neither replaces service eligibility or jurisdiction checks.",
  },
  {
    question: "Do good reviews mean a professional is verified?",
    answer:
      "No. Reviews and reputation are subjective experience signals that complement verification, but they are tracked separately and never grant or influence verification states.",
  },
  {
    question: "How do I know whether a status is current?",
    answer:
      "Every trust dimension exposes its evaluation status, source type, and currentness dates. Statuses automatically shift to stale or expired when validity windows pass or source data changes.",
  },
  {
    question: "What happens if information changes?",
    answer:
      "When underlying facts change—such as an expired license or a new jurisdiction request—the system visibly updates the trust state to reflect the change, opening a path for resolution.",
  },
  {
    question: "What happens if there is a dispute?",
    answer:
      "Disputes are handled through a governed, neutral dispute resolution path. Open disputes remain separate and do not silently act as an opaque trust penalty or permanent finding of fault.",
  },
  {
    question: "How do I report a concern?",
    answer:
      "Platform safety or integrity concerns can be submitted through a dedicated reporting process that protects reporter details while evaluating the claim according to platform governance rules.",
  },
  {
    question: "Does ZoikoRum guarantee a professional's work?",
    answer:
      "No. ZoikoRum provides marketplace infrastructure and transparent trust evidence, but buyers remain responsible for assessing project-specific suitability and making final engagement decisions.",
  },
] as const;

export default function TrustFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="trust-faq"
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
              Trust, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/professional-verification"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Professional Verification</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {TRUST_FAQ_ITEMS.map((item, index) => {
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

                {/* Collapsible Answer Block */}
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
