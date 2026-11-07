"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Does ZoikoRum provide legal, accounting, tax or investment advice?",
    answer:
      "No. ZoikoRum is a technology platform providing marketplace, contracting, and payment-workflow infrastructure. ZoikoRum does not itself provide legal, tax, accounting, investment, or other regulated professional advice.",
  },
  {
    question: "Are the professionals ZoikoRum employees?",
    answer:
      "No. Marketplace professionals are independent practitioners, firms, or third-party service organizations. They are not ZoikoRum employees, agents, or partners unless expressly identified in writing.",
  },
  {
    question: "What does “verified” mean?",
    answer:
      "“Verified” denotes that specific identity, credential, or corporate standing checks were completed as of the timestamp shown. It does not certify quality, suitability, competence, or future performance.",
  },
  {
    question: "Does ZoikoRum guarantee a professional's work?",
    answer:
      "No. ZoikoRum facilitates milestones and payment protections, but neither supervises nor guarantees the results, deliverables, or substantive accuracy of professional work.",
  },
  {
    question: "Who is responsible for the professional service?",
    answer:
      "The underlying professional or firm is directly responsible for their professional deliverables, duty of care, and compliance with statutory and professional licensing standards.",
  },
  {
    question: "Can a professional offer a regulated service everywhere?",
    answer:
      "No. Regulated services are governed by state, national, and professional licensing jurisdictions. Buyers must independently verify that a professional is authorized in their specific location.",
  },
  {
    question: "Is AI-generated content professional advice?",
    answer:
      "No. Platform AI features provide discovery aids, structuring assistance, and drafts. They are not authoritative professional advice and must never replace qualified counsel.",
  },
];

export default function DisclaimerFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Heading & Link (4 cols) */}
        <div className="col-span-4 flex flex-col items-start">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono mb-2">
            — QUESTIONS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12] mb-6">
            The disclaimer,{" "}
            <span className="text-[#0B6657]">answered.</span>
          </h2>

          <Link
            href="#who-owns-what"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6657] hover:text-[#084e42] transition-colors"
          >
            <span>Who does what</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Right Column: Accordion (8 cols) */}
        <div className="col-span-8 flex flex-col divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4 sm:py-4.5">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs sm:text-[14px] font-semibold text-[#0D1C27] group-hover:text-[#0B6657] transition-colors">
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center shrink-0 text-gray-500 group-hover:border-[#0B6657] group-hover:text-[#0B6657] transition-colors">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <p className="pt-3 pb-1 text-xs text-[#5A6A78] leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-4">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — QUESTIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            The disclaimer,{" "}
            <span className="text-[#0B6657]">answered.</span>
          </h2>
        </div>

        {/* Mobile Image: pd33.png */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/220] mb-3 bg-gray-100">
          <Image
            src="/images/Professional-Disclaimer/pd33.png"
            alt="Customer asking questions"
            fill
            className="object-cover"
          />
        </div>

        {/* Link below image */}
        <div className="mb-5">
          <Link
            href="#who-owns-what"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6657] hover:text-[#084e42]"
          >
            <span>Who does what</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 7 Accordion Items */}
        <div className="flex flex-col divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-3.5">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between text-left gap-3 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs font-semibold text-[#0D1C27]">
                    {faq.question}
                  </span>
                  <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center shrink-0 text-gray-500">
                    {isOpen ? (
                      <Minus className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <p className="pt-2.5 pb-1 text-[11px] text-[#5A6A78] leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
