"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const PRIVACY_FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is the ZoikoRum Privacy Center?",
    answer:
      "The ZoikoRum Privacy Center is your central hub for orientation, action routing, and accessing approved request and preference entry points. It helps you navigate privacy choices and statutory rights workflows based on your resolved context.",
  },
  {
    question: "Is Privacy Center the same as the Privacy Policy?",
    answer:
      "No. The Privacy Policy is the authoritative legal disclosure document for its approved scope. The Privacy Center is an interactive guidance and action routing layer designed to help you exercise controls and locate official notices.",
  },
  {
    question: "What privacy rights do I have?",
    answer:
      "Your privacy rights depend on your applicable jurisdiction, entity, and role. Available actions—such as data access, correction, deletion, or restriction—appear dynamically once your context is resolved by authoritative sources.",
  },
  {
    question: "How do I request access to or deletion of my personal data?",
    answer:
      "Navigate to the Rights & Requests section within the Privacy Center. Select the action that applies to your intent (e.g., Access or Delete) to initiate a formal request through our multi-step verified journey.",
  },
  {
    question: "Is deleting my account the same as deleting my personal data?",
    answer:
      "No. Closing your account terminates active sessions and removes public profile projections. A statutory data deletion request is a separate legal process governed by domain retention windows and legal hold requirements.",
  },
  {
    question: "Is Records & Exports the same as a privacy access request?",
    answer:
      "No. Records & Exports generates a permissioned product package of active workspace data for your current role. A formal privacy access request is an authoritative legal/privacy workflow.",
  },
  {
    question: "Where can I change cookie or privacy preferences?",
    answer:
      "You can manage browser cookies, marketing communications, and profile discoverability controls directly in the Preferences & Choices section of the Privacy Center.",
  },
  {
    question: "How do I report a security vulnerability?",
    answer:
      "Security vulnerabilities should not be submitted via general forms or privacy channels. Please route technical security findings through our dedicated Responsible Disclosure workflow.",
  },
  {
    question:
      "Can I see or delete verification, dispute or report evidence through Privacy Center?",
    answer:
      "No. Raw identity evidence, dispute materials, and payment credentials are kept strictly isolated within their respective specialist domain workflows (Data Protection and Trust & Safety) to maintain security boundaries.",
  },
  {
    question: "Is ZoikoRum GDPR or CCPA compliant?",
    answer:
      "ZoikoRum is built around strict data governance principles, supporting statutory rights requests, context-aware access, purpose minimization, and jurisdiction-specific preference controls.",
  },
] as const;

export default function PrivacyFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="privacy-faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Header & Direct Policy Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Privacy, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/privacy/policy"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Read Privacy Policy</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {PRIVACY_FAQ_ITEMS.map((item, index) => {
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

                {/* Collapsible Answer Pane */}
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
