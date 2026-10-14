"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What does Security & Compliance mean on ZoikoRum?",
    answer:
      "It is the public assurance layer for security, privacy, governance, compliance evidence and operational transparency. It explains the principles ZoikoRum supports and directs you to the authoritative detail.",
  },
  {
    question: "Does ZoikoRum claim specific security certifications?",
    answer:
      "ZoikoRum does not make blanket certification claims. Specific certifications, audit reports, or compliance badges apply to designated systems or partner infrastructure and are qualified per domain.",
  },
  {
    question: "How does ZoikoRum approach privacy and data handling?",
    answer:
      "Through strict data minimization and a hard boundary separating public marketplace information (profiles, services) from operational records (contracts, invoices, identity credentials).",
  },
  {
    question: "What does “vetted” mean?",
    answer:
      "“Vetted” refers to professional qualification, identity confirmation, and regulatory standing checks. It is an identity and competence check, not a substitute for platform security controls.",
  },
  {
    question: "Can AI approve contracts, release payments or verify credentials?",
    answer:
      "No. AI tools assist with discovery, drafting, and risk signals, but consequential decisions—such as contract approvals, credential verification, and milestone releases—always require authorized human authority.",
  },
  {
    question: "Is ZoikoRum compliant in every country?",
    answer:
      "ZoikoRum makes no universal blanket compliance claim. Requirements, tax treatments, payment availability, and regulated professional licensing depend on the jurisdiction of engagement.",
  },
  {
    question: "Where do I report a potential security issue?",
    answer:
      "Potential security vulnerabilities should be submitted through our approved Responsible Disclosure channel to ensure prompt, confidential handling by our security team.",
  },
  {
    question: "Where can I check current service availability?",
    answer:
      "Real-time platform uptime, incident logs, and service status are tracked live on our authoritative Service Status page.",
  },
  {
    question: "How can an enterprise request deeper assurance material?",
    answer:
      "Enterprise security, procurement, and legal teams can request our Enterprise Diligence Pack, including security questionnaires and governance details, through Enterprise Access.",
  },
  {
    question: "How are audit-ready records different from compliance-certification?",
    answer:
      "Audit-ready records provide immutable, chronological evidence trails of contracts, approvals, and transactions for internal review, whereas certifications represent third-party attestation.",
  },
];

export default function SecurityFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#0B6657]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Security & compliance questions
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0D1C27] tracking-tight leading-[1.1]">
            Frequently asked<br />questions
          </h2>
        </div>

        {/* Right Column: FAQ Accordion (7 cols) */}
        <div className="lg:col-span-7 divide-y divide-gray-200">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full text-left font-bold text-sm sm:text-base text-[#0D1C27] focus:outline-none group cursor-pointer"
                >
                  <span className="group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span className="text-gray-500 shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-3 text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed pr-6">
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
