"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const DISCLOSURE_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Where do I report a potential ZoikoRum security vulnerability?",
    answer:
      "Vulnerabilities should be reported exclusively through the currently designated security-owned reporting channel outlined on this page. Never submit technical vulnerability details via general forms or privacy channels.",
  },
  {
    question: "What systems are in scope?",
    answer:
      "Only assets, domains, and apps explicitly listed in the current approved policy v[n] are in scope. Unlisted or third-party assets are never assumed authorized for testing.",
  },
  {
    question: "Does this page give me permission to test ZoikoRum systems?",
    answer:
      "No. This page and its reporting channels do not grant testing authorization by implication. Testing permissions come exclusively from the explicit wording of the current approved policy.",
  },
  {
    question: "What should I include in a report?",
    answer:
      "Provide enough structured information for our security team to investigate—including affected assets, observed behavior, safe reproduction steps, and estimated impact—while omitting unnecessary sensitive data like authentication secrets or passwords.",
  },
  {
    question: "Does ZoikoRum have a bug bounty?",
    answer:
      "Bug bounty participation, eligibility, and reward terms are never implied. They apply only when explicitly stated by a current approved policy source.",
  },
  {
    question: "Will ZoikoRum respond within a specific time?",
    answer:
      "Response timelines and triage commitments are governed solely by the current approved policy terms rather than general assumptions or external deadlines.",
  },
  {
    question: "Can I report anonymously?",
    answer:
      "Anonymous reporting is supported only if explicitly permitted by the current approved reporting policy terms.",
  },
  {
    question: "Can I publish the vulnerability?",
    answer:
      "Public disclosure and publication expectations are governed strictly by coordinated disclosure terms in the approved policy. No automatic publication rights are implied.",
  },
  {
    question:
      "Is this where I report account compromise or suspicious payments?",
    answer:
      "No. Account security issues and payment problems are handled by dedicated specialist teams (Account Support and Payment Support) rather than the Responsible Disclosure triage queue.",
  },
  {
    question: "Is this where I report harassment or marketplace abuse?",
    answer:
      "No. Trust & Safety concerns, harassment, and marketplace conduct issues must be routed directly through Trust & Safety reporting channels.",
  },
] as const;

export default function ResponsibleDisclosureFaq() {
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
              Disclosure, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/responsible-disclosure/policy"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Read Reporting Policy</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {DISCLOSURE_FAQ_ITEMS.map((item, index) => {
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
