"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    question: "What does Audit & Reporting track?",
    answer:
      "Audit & Reporting tracks every material engagement lifecycle event across Contracts, Approval Workflows, Policy Engine, Milestone Delivery, and Payment Protection. This includes contract signatures, scope changes, approvals, delegation actions, milestone acceptances, payment release references, and evidence package exports.",
  },
  {
    question: "Is the audit trail the source of truth for contracts or payments?",
    answer:
      "No. Upstream operational engines remain authoritative for their respective business state: executed contracts live in Contracts & Controls, payments execute through Payment Protection, and policies originate in the Policy Engine. Audit & Reporting maintains an immutable, append-only projection that records verifiable cryptographic hashes and lineage links back to those primary source records.",
  },
  {
    question: "Can I see who approved a decision?",
    answer:
      "Yes. Every recorded approval decision captures the exact authenticated actor identity, organization context, timestamp, and the specific delegated authority role or policy profile under which the approval was granted, preventing anonymous or untraceable actions.",
  },
  {
    question: "Can we create reports across multiple engagements?",
    answer:
      "Yes. The Organization Reporting Workspace allows authorized program leads and enterprise administrators to aggregate governed metrics, approval timelines, delivery signals, and compliance health across programs, quarters, and supplier categories without modifying operational state.",
  },
  {
    question: "How are exports controlled?",
    answer:
      "Export is a governed action, not a convenience download. Generating an evidence export requires selecting permitted scopes and categories, validating role access, stating an explicit business purpose, and logging the export package generation into the permanent audit history.",
  },
  {
    question: "Does an audit export guarantee legal admissibility?",
    answer:
      "ZoikoRum provides verifiable cryptographic lineage, SHA-256 event digests, and complete custody metadata, but legal admissibility ultimately depends on local jurisdiction, statutory procedural rules, and evidentiary standards. We claim verifiable traceability and custody integrity, not universal legal determinations.",
  },
  {
    question: "Does Audit & Reporting include payment information?",
    answer:
      "Audit & Reporting includes payment references, escrow status transitions, release authorizations, and settlement timestamps. Sensitive financial details such as banking routing numbers or proprietary payment credentials remain masked or isolated within regulated payment rails.",
  },
  {
    question: "Can AI summarize audit activity?",
    answer:
      "AI can assist by drafting plain-language summaries and highlighting version diffs across permitted events. However, all AI-generated narrative carries an explicit 'AI-assisted summary' label with direct source links, and AI is never permitted to omit contradictory events or invent context.",
  },
  {
    question: "Can professionals see buyer-internal governance records?",
    answer:
      "No. Strict jurisdictional and role boundaries prevent suppliers or independent professionals from viewing internal buyer approval routings, procurement memos, or confidential pricing policies. Stakeholders only see governed projections permitted within their contract boundary.",
  },
  {
    question: "Is reporting the same in every country?",
    answer:
      "No. Reporting projections enforce jurisdiction-specific retention periods, cross-border transfer restrictions, and data privacy masking (such as GDPR or CCPA rules) before data leaves the system, ensuring compliance with local statutory mandates.",
  },
];

export default function AuditReportingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="w-full bg-white py-20 lg:py-28 border-t border-stone-200"
    >
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (5 cols): Heading, Photo & Contact Link */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Questions
              </span>
            </div>

            {/* Headline */}
            <div className="flex flex-col">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                Audit &amp;
                <br />
                Reporting,
              </h2>
              <div className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                answered.
              </div>
            </div>

            {/* Photographic Asset image (35).png */}
            <div className="relative w-full sm:w-[411px] h-[240px] sm:h-[260px] rounded-2xl overflow-hidden shadow-xs border border-stone-200 bg-stone-100 mt-2">
              <Image
                src="/images/audit-and-reporting/image (35).png"
                alt="Two business professionals in open office discussing governance"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 411px"
              />
              <div className="absolute inset-0 rounded-2xl shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)] pointer-events-none" />
            </div>

            {/* Talk to Sales link */}
            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-gray-900 hover:text-teal-800 transition-colors text-base font-normal font-['Geist'] leading-6 group cursor-pointer"
              >
                <span>Talk to Sales</span>
                <ArrowRight className="w-4 h-4 text-teal-800 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column (7 cols): Accordion of 10 Questions */}
          <div className="lg:col-span-7 border-t border-stone-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="border-b border-stone-200 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-teal-800 group transition-colors"
                  >
                    <span className="text-gray-900 group-hover:text-teal-900 text-base sm:text-lg font-medium font-['Geist'] leading-7">
                      {faq.question}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center shrink-0 group-hover:border-teal-800 transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-gray-700 group-hover:text-teal-800" />
                      ) : (
                        <Plus className="w-4 h-4 text-gray-700 group-hover:text-teal-800" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-5 pr-10 text-stone-600 text-sm sm:text-base font-normal font-['Geist'] leading-relaxed">
                      <p>{faq.answer}</p>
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
