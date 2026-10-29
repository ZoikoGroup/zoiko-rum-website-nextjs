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
    question: "What is Webhooks?",
    answer:
      "Webhooks provide source-controlled event definitions, payload context, delivery requirements, lifecycle information, and security guidance to build event-driven integrations[cite: 16].",
  },
  {
    question: "Which webhook events are available?",
    answer:
      "Event families and records come exclusively from the approved Webhook Event Registry[cite: 15]. Exact availability depends on your approved technical source and active contract terms[cite: 16].",
  },
  {
    question: "How are webhook deliveries verified?",
    answer:
      "Deliveries use source-defined verification methods and cryptographic signatures to ensure requests originate from verified technical sources without invented fallback logic[cite: 16].",
  },
  {
    question: "Are webhook deliveries retried?",
    answer:
      "Retry guidance and backoff behavior are published only when explicitly defined and supported by the underlying technical source[cite: 16].",
  },
  {
    question: "Are events delivered in order or exactly once?",
    answer:
      "No event guarantees strict global ordering or exactly-once delivery unless specified by the concrete event family contract and approved execution source[cite: 16].",
  },
  {
    question: "Where are API endpoints documented?",
    answer:
      "API endpoints, request/response contracts, and implementation guidelines are maintained within dedicated developer documentation and approved integration guides[cite: 16].",
  },
  {
    question: "How do I implement a webhook integration?",
    answer:
      "Start by finding approved events in the registry, reading the payload schema as implementation truth, and following approved integration patterns[cite: 15, 16].",
  },
  {
    question: "Is the developer service currently healthy?",
    answer:
      "Live developer-service health, incidents, and uptime telemetry are available directly through the official API Status page[cite: 16].",
  },
];

export default function WebhooksFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="webhooks-faq"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Event Catalog Link */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              Webhooks, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Event catalog</span>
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
