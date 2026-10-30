"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface SalesFaqItem {
  question: string;
  answer: string;
}

const SALES_FAQ_ITEMS: SalesFaqItem[] = [
  {
    question: "What is Contact Sales for?",
    answer:
      "Contact Sales is ZoikoRum's general commercial-coordination route for prospective buyers and organizations to route commercial questions appropriately.",
  },
  {
    question: "How do I request a demo?",
    answer:
      "You can use our dedicated Request a Demo path for a guided product platform evaluation.",
  },
  {
    question: "I already use ZoikoRum. Should I contact Sales?",
    answer:
      "No. If you are already in an engagement or active account, please use our dedicated Support routes (Payment Support, Dispute Resolution) instead.",
  },
  {
    question: "Can Sales answer security or privacy questions?",
    answer:
      "No. Security vulnerabilities and privacy data requests must go through their respective specialist routes (Responsible Disclosure and Privacy Center).",
  },
  {
    question: "Can I send confidential documents with my sales request?",
    answer:
      "No. Never include confidential files, API keys, passwords, or sensitive material through standard commercial contact forms.",
  },
  {
    question: "How quickly will Sales respond?",
    answer:
      "There are no guaranteed response times or timing promises for commercial enquiries.",
  },
  {
    question: "Where can I see pricing?",
    answer:
      "Current public commercial information and pricing details are available directly in our Fees & Billing section.",
  },
  {
    question: "Can I contact Sales by phone or email?",
    answer:
      "All commercial coordination is managed through our secure structured online intake forms to ensure correct routing.",
  },
  {
    question: "I want to join as a professional. Is this the right form?",
    answer:
      "No. Professional onboarding and careers have their own dedicated registry and application routes.",
  },
  {
    question:
      "Can Sales guarantee a professional, integration or compliance outcome?",
    answer:
      "No. Sales enquiries coordinate commercial discussions and do not guarantee specific operational, technical, or compliance outcomes.",
  },
];

export default function SalesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Link */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Contact Sales, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <div>
            <Link
              href="#sales-inquiry"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
            >
              <span>Start a Sales Inquiry</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Accordion Questions List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {SALES_FAQ_ITEMS.map((item, index) => {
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

                {/* Accordion Content */}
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
