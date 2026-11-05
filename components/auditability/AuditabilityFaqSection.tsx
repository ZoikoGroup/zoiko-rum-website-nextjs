"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface AuditFaqItem {
  question: string;
  answer: string;
}

const AUDIT_FAQ_ITEMS: AuditFaqItem[] = [
  {
    question: "What does Auditability mean on ZoikoRum?",
    answer:
      "Auditability means connecting material engagement actions back to durable, versioned source records while preserving clear lineage across actors, roles, and temporal states.",
  },
  {
    question: "Is every action recorded forever?",
    answer:
      "No. Auditability focuses on material governance events defined by domain owners. Retention periods and recording scopes follow tenant policies and applicable privacy boundaries.",
  },
  {
    question: "Is the audit trail immutable?",
    answer:
      "The audit log preserves historical integrity by appending explicit correction references rather than silently overwriting past events. Permanent retention depends on underlying source storage.",
  },
  {
    question: "Can I download audit records?",
    answer:
      "Yes. Authorized users with appropriate tenant permissions can package and export permissioned evidence trails via the Records & Exports specialist route.",
  },
  {
    question: "Where do I see timelines/reports?",
    answer:
      "Operational timelines and aggregated audit reporting are accessible through the Audit & Reporting dashboard for authorized accounts.",
  },
  {
    question: "Can Auditability prove legal compliance?",
    answer:
      "No. Auditability supports governance review by providing traceable evidence, but it does not itself certify legal, regulatory, or evidentiary sufficiency for legal proceedings.",
  },
  {
    question: "Can I see who approved something?",
    answer:
      "Yes. Where the authoritative source system permits, audit rows explicitly record the actor, role, and delegation context attached to an approval event.",
  },
  {
    question: "What happens if a record is corrected?",
    answer:
      "Corrections create a new version entry linked to the original record through a visible correction reference ID. Superseded states remain preserved for historical auditing.",
  },
  {
    question: "Does AI create audit records?",
    answer:
      "No. AI tools only generate bounded explanation metadata where implemented. They cannot invent missing events or create authoritative source records.",
  },
  {
    question: "Are private disputes or concerns visible?",
    answer:
      "No. Private disputes and safety concerns are permission-scoped by default. Unpermitted actors see a neutral access state rather than hidden or exposed metadata.",
  },
];

export default function AuditabilityFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="audit-faq"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Navigation Link */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                QUESTIONS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Auditability, <br />
              <span className="text-[#0E5A44]">answered.</span>
            </h2>
          </div>

          <div>
            <Link
              href="#the-evidence-chain"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
            >
              <span>The evidence chain</span>
              <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive Accordion List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
          {AUDIT_FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#111827] leading-snug group-hover:text-[#0E5A44] transition-colors">
                    {item.question}
                  </h3>

                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "border-[#0E5A44] bg-[#0E5A44] text-white"
                        : "border-black/15 text-[#6B7280] group-hover:border-[#0E5A44] group-hover:text-[#0E5A44]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                  </div>
                </button>

                {/* Accordion Answer Content */}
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
