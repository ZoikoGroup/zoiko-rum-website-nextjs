"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const DATA_FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does Data Protection mean on ZoikoRum?",
    answer:
      "Data Protection on ZoikoRum provides complete visibility into how data is collected, accessed, protected, shared, retained, and deleted. Every claim is tied to clear scope, source ownership, and currentness rather than generic language.",
  },
  {
    question: "What personal data does ZoikoRum collect?",
    answer:
      "We collect only source-backed fields required for marketplace profile discovery, verification signals, engagement workflows, and billing operations. No unnecessary or 'just in case' fields are requested.",
  },
  {
    question: "Who can see my data?",
    answer:
      "Visibility depends strictly on context and user role. Public marketplace profiles are distinct from restricted engagement records and org settings. Server-side authorization ensures private data never bleeds into public views.",
  },
  {
    question: "Where is my data stored or processed?",
    answer:
      "Storage and processing locations are displayed only when backed by a current, authoritative source supporting the exact scope. Otherwise, status is listed as 'Not established for public display'.",
  },
  {
    question: "How long does ZoikoRum keep data?",
    answer:
      "Data retention follows strict lifecycle schedules determined by active engagement requirements, legal obligations, and statutory periods. Expired records automatically trigger automated purge pipelines.",
  },
  {
    question: "Can I delete my data?",
    answer:
      "Yes. You can manage profile visibility settings, clear export files, initiate account closure, or submit a formal privacy-rights request depending on your specific intent.",
  },
  {
    question:
      "Is downloading Records & Exports the same as a privacy access request?",
    answer:
      "No. A product export is a permissioned package of records for your active role. A formal privacy access request is a separate legal process governed directly by our Privacy Center.",
  },
  {
    question: "Can other users see my identity or credential documents?",
    answer:
      "No. Raw identity and credential evidence remains strictly enclosed within the verification workflow. Public profiles display only approved summary signals and verification metadata.",
  },
  {
    question: "Does ZoikoRum share data with vendors or subprocessors?",
    answer:
      "Sharing occurs strictly as defined by authoritative sources for approved operational purposes. We do not maintain or invent arbitrary subprocessor lists or make absolute unsupported claims.",
  },
  {
    question: "How do I report a security vulnerability or privacy concern?",
    answer:
      "Security vulnerabilities should be routed through Responsible Disclosure, while privacy or safety concerns can be reported directly to Trust & Safety via the Privacy Center.",
  },
  {
    question: "Is ZoikoRum GDPR compliant?",
    answer:
      "ZoikoRum implements core GDPR principles including purpose limitation, data minimization, role-aware access control, explicit retention boundaries, and dedicated privacy-rights request workflows.",
  },
] as const;

export default function DataProtectionFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="data-protection-faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Title & Privacy Center Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Data protection, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/privacy/center"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Privacy Center</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Accordion Questions List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {DATA_FAQ_ITEMS.map((item, index) => {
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
