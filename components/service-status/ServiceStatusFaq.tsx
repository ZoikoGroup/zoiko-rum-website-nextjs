"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const SERVICE_STATUS_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is ZoikoRum down?",
    answer:
      "Check the component state registry above for real-time status. Active platform-wide issues or component degradations are published immediately with authoritative timeline updates.",
  },
  {
    question: 'What does "operational" mean?',
    answer:
      "Operational indicates that system health checks from the canonical status registry are passing within normal parameters and no public incidents are currently open for that component.",
  },
  {
    question: "Why is my account having trouble if no incident is listed?",
    answer:
      "Public status reflects system-wide health. Account-specific issues, such as permission, organization, or billing holds, do not appear on the public status page and should be handled via Support.",
  },
  {
    question: "Are scheduled maintenance and incidents the same?",
    answer:
      "No. Scheduled maintenance represents planned operational work within approved windows. Incidents cover unexpected service degradation or outages.",
  },
  {
    question: "Where can I see API status?",
    answer:
      "API, webhook, and integration status are tied directly to the same canonical status registry and can be inspected via the Developer API Status section.",
  },
  {
    question: "Does the status page show ZoikoRum's SLA?",
    answer:
      "No. Status records and closed incident histories reflect operational events and datasets; they do not construct or imply contractual SLA terms or uptime guarantees.",
  },
  {
    question: "Can I report a security vulnerability here?",
    answer:
      "No. Security concerns and vulnerabilities must be submitted through our dedicated Responsible Disclosure pathway rather than the public status board.",
  },
  {
    question: "Can I subscribe to incident updates?",
    answer:
      "Yes, subscription mechanisms are available whenever enabled by the operational registry to receive verified, real-time status alerts.",
  },
  {
    question: "Why does the page say status is unavailable?",
    answer:
      "If operational telemetry or status feeds cannot be retrieved, the page explicitly displays 'unavailable' rather than incorrectly showing 'operational' or 'no incidents.'",
  },
  {
    question: "Does a resolved incident mean every affected user is fixed?",
    answer:
      "A resolved incident means the system-wide issue is closed. If your specific account remains affected, contact Support with the incident reference number.",
  },
] as const;

export default function ServiceStatusFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="service-status-faq"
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
              Service status, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <Link
            href="/support"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
          >
            <span>Still having trouble?</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {SERVICE_STATUS_FAQ_ITEMS.map((item, index) => {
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
