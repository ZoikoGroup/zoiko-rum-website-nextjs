"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FINANCE_FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "Does ZoikoRum provide accounting, financial, tax or investment advice?",
    answer:
      "No. ZoikoRum provides marketplace and professional-engagement infrastructure. All specialized advisory, accounting, tax, or financial services are performed directly by verified independent professionals or firms.",
  },
  {
    question: "What Finance & Accounting services can I find?",
    answer:
      "You can find professionals covering FP&A, CFO advisory, bookkeeping, tax planning, financial modeling, audit support, transaction preparation, and corporate finance within our approved taxonomy.",
  },
  {
    question:
      "How do I know a finance or accounting professional is qualified?",
    answer:
      "Every profile displays transparent verification signals—including exact credential names, identity checks, issuing sources, and active validity dates—so you can inspect proof directly.",
  },
  {
    question: "Can I search for a CPA or other credential?",
    answer:
      "Yes. You can filter and search by exact credential types, jurisdictions, and specific service competencies across individuals and registered firms.",
  },
  {
    question:
      "Does Audit support mean the professional can perform an independent audit?",
    answer:
      "No. Audit support covers audit preparation, schedule reconciliation, and workpaper organization. Statutory independent audits require specific regulatory licensing and firm authorization per jurisdiction.",
  },
  {
    question: "Does Transactions mean investment banking or securities advice?",
    answer:
      "No. Transaction preparation services assist with financial due diligence and deal readiness. They do not imply securities underwriting, broker-dealer activity, or regulated investment advice.",
  },
  {
    question: "How are finance/accounting engagements handled?",
    answer:
      "Engagements transition structured requirements into formal proposals, scope/SOW approvals, milestone tracking, and secure payment protection with clear record archiving.",
  },
  {
    question:
      "Does ZoikoRum guarantee financial accuracy or business outcomes?",
    answer:
      "No. A verified trust status or credential check confirms evidence source validity but does not guarantee specific commercial outcomes or replace professional review.",
  },
  {
    question:
      "Can my organization govern external finance and accounting services?",
    answer:
      "Yes. Enterprise access provides policy governance, spending controls, credential requirements, and organizational permission hierarchies for managing external specialists.",
  },
  {
    question: "What if I have a dispute with a professional?",
    answer:
      "Contested engagements move through our structured Dispute Resolution pathway to review scope, milestone deliverables, and agreed contractual terms fairly.",
  },
] as const;

export default function FinanceAccountingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="finance-accounting-faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & CTA Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Finance & <br />
              accounting, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/find-professionals"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Find professionals</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FINANCE_FAQ_ITEMS.map((item, index) => {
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
