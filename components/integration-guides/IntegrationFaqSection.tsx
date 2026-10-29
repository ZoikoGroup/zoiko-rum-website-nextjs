"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What are Integration Guides?",
    answer:
      "Integration Guides provide source-controlled implementation patterns, prerequisites, architecture steps, and security handoffs for approved technical workflows[cite: 16].",
  },
  {
    question: "Which systems does ZoikoRum integrate with?",
    answer:
      "Integration paths depend exclusively on approved technical sources and canonical contracts defined in official registries[cite: 16].",
  },
  {
    question: "Where are the exact API calls?",
    answer:
      "Exact API endpoints, parameters, and request/response contracts are maintained within dedicated API Documentation[cite: 16].",
  },
  {
    question: "Where are webhook event and payload details?",
    answer:
      "Webhook events, payloads, and delivery specifications reside in the official Webhook Event Catalog and documentation[cite: 16].",
  },
  {
    question: "Can I copy a guide directly into production?",
    answer:
      "No. Guides provide conceptual patterns and implementation guidance; they do not create production contracts, access, or automated deployments[cite: 16].",
  },
  {
    question: "Does a guide mean my organization has access?",
    answer:
      "No. Documented or published guides do not imply organization entitlement, feature eligibility, or active service access[cite: 16].",
  },
  {
    question: "How do I know if the API is currently working?",
    answer:
      "Check live developer-service health, incidents, and performance telemetry directly on the official API Status page[cite: 16].",
  },
  {
    question: "Can AI fill in missing implementation steps?",
    answer:
      "No. Implementation steps and configuration parameters are governed strictly by authoritative technical sources without invented logic[cite: 16].",
  },
];

export default function IntegrationFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="integration-faq"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Guide Finder Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Integration Guides, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/finder"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Guide Finder</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {FAQ_ITEMS.map((item, index) => {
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
