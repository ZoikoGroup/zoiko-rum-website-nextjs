"use client";

import React, { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function ProcurementTeamsAnswered() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does ZoikoRum support procurement teams?",
      answer:
        "ZoikoRum connects marketplace speed with enterprise procurement discipline. It provides real-time visibility across the entire sourcing lifecycle—from requirement definition and professional qualification to approvals, contract execution, payment state, and audit-ready evidence retention.",
    },
    {
      question: "Is ZoikoRum a replacement for our procurement or ERP system?",
      answer:
        "No. ZoikoRum acts as a permissioned read and governance layer linked directly to authoritative sources. It does not replace your native purchase-order, invoice, supplier-master, or ERP systems unless explicitly configured and integrated.",
    },
    {
      question: "Can procurement control which professionals can be engaged?",
      answer:
        "Yes. Procurement teams can set strict qualification dimensions, identity verification policies, and policy engine rules that enforce hard eligibility prior to engagement authorization.",
    },
    {
      question: "How are approvals handled?",
      answer:
        "Approval workflows enforce explicit decision-making tied to specific roles and object versions (such as SOW v4). No timeout implies approval, delegation cannot broaden authority, and material changes require reapproval.",
    },
    {
      question: "What happens when scope or terms change?",
      answer:
        "When a material change, exception, or contract amendment occurs, ZoikoRum invalidates stale approvals/eligibility and prompts automatic re-evaluation so the permanent audit record always reflects true state.",
    },
    {
      question: "Can procurement see payment status?",
      answer:
        "Yes. Procurement has real-time visibility into funding, release, hold, refund, and payout references where supported, without duplicating or managing money movement directly.",
    },
    {
      question: "Can we use ZoikoRum across jurisdictions?",
      answer:
        "Yes. Eligibility, regulated services, data protection, and contract/payment rules can be configured to adapt dynamically based on regional policy and market-specific requirements.",
    },
    {
      question: "What evidence can procurement retain?",
      answer:
        "Procurement retains complete requirement history, verification states, decision request outcomes, executed SOW versions, milestone acceptance references, and exportable, source-linked audit packages.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Heading & Sticky CTA Link */}
          <div className="lg:col-span-5 flex flex-col justify-between items-start gap-8 lg:sticky lg:top-24">
            <div className="flex flex-col gap-6">
              {/* Top Tag */}
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[#0A6660]"></span>
                <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                  QUESTIONS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight leading-[1.08]">
                Procurement teams,{" "}
                <span className="text-[#0A6660] font-semibold block sm:inline">
                  answered.
                </span>
              </h1>
            </div>

            {/* Request a Demo CTA */}
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors pt-2"
            >
              Request a Demo
              <ArrowRight className="w-4 h-4 text-[#0A6660]" />
            </a>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 border-t border-[#E6E2D8] flex flex-col w-full">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="border-b border-[#E6E2D8] transition-colors"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-6 flex items-center justify-between text-left gap-4 cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#1A1A1A] group-hover:text-[#0A6660] transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-7 h-7 rounded-full border border-[#E6E2D8] group-hover:border-[#0A6660] flex items-center justify-center flex-shrink-0 transition-colors bg-[#FBF9F5]/60">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#0A6660]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#0A6660]" />
                      )}
                    </div>
                  </button>

                  {/* Accordion Answer Content */}
                  {isOpen && (
                    <div className="pb-6 pr-8">
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
