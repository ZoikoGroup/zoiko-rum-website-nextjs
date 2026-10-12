"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What is ZoikoRum for Enterprises?",
    answer:
      "ZoikoRum for Enterprises is the enterprise path for organizations that need access to professional expertise together with controls around verification and eligibility, policy, authority, approvals, contracts, payment state, exceptions and engagement records. Availability of specific features can vary by program, service and market.",
  },
  {
    question: "How does ZoikoRum support enterprise procurement?",
    answer:
      "ZoikoRum provides structured workflows that align marketplace engagement with internal procurement policies, approvals, and authorization chains.",
  },
  {
    question: "Can we apply our own policies and approval requirements?",
    answer:
      "Yes, organizations can configure and apply their custom policies and approval requirements across all professional service engagements.",
  },
  {
    question:
      "Can enterprise teams control who is authorized to approve engagements?",
    answer:
      "Yes, approval workflows ensure that decision authority is explicitly mapped to designated roles and authorized personnel.",
  },
  {
    question: "Does ZoikoRum provide audit-ready records?",
    answer:
      "Yes, all actions, versions, approvals, and exceptions generate source-linked evidence trails designed for compliance and audit oversight.",
  },
  {
    question: "How does payment protection work for enterprise engagements?",
    answer:
      "Payment states follow accepted work and approvals, separating funding, release conditions, holds, and payouts securely.",
  },
  {
    question: "Is ZoikoRum suitable for cross-border professional services?",
    answer:
      "Yes, the platform surfaces jurisdiction-aware controls for service geography, eligibility, contracting, and local compliance.",
  },
  {
    question: "Does ZoikoRum AI approve professionals, contracts or payments?",
    answer:
      "AI tools assist with discovery and workflow routing, but final approvals and governance decisions remain under human enterprise authority.",
  },
  {
    question: "What is in the procurement pack?",
    answer:
      "The procurement pack includes approved security, privacy, governance, and legal materials, each with an owner, version, and review date.",
  },
  {
    question: "How do we get started?",
    answer:
      "You can request an enterprise demo or contact our team to discuss your organization's specific governance and procurement requirements.",
  },
] as const;

export default function EnterpriseFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Info */}
        <div className="lg:col-span-4 flex flex-col items-start text-left sticky top-24">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Enterprise buying questions
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.1] tracking-tight text-[#0E2430] mb-4">
            Frequently asked questions
          </h2>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Need materials for your security or procurement review?
          </p>
        </div>

        {/* Right Column: FAQ Accordion */}
        <div className="lg:col-span-8 flex flex-col w-full">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-gray-200 py-6 flex flex-col items-start text-left w-full"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full text-left font-bold text-base md:text-lg text-[#0E2430] focus:outline-none group"
                >
                  <span className="group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span className="p-1 rounded-full bg-gray-100 text-[#0E2430] shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed pr-8">
                    {item.answer}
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
