'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'What is ZoikoRum Policy Engine?',
    answer:
      'It is the configurable engagement-rules layer within Contracts & Controls. It lets organizations define rules that evaluate automatically during scoping, contracting, and payment, ensuring engagements comply with organizational standards without slowing down delivery.',
  },
  {
    question: 'Does the Policy Engine replace human legal and finance approvers?',
    answer:
      'No. Policy Engine evaluates deterministic rule thresholds and identifies when human approval is required. It then routes those requirements cleanly to designated enterprise approvers through Approval Workflows, maintaining human executive accountability.',
  },
  {
    question: 'How are cross-border and jurisdiction differences managed?',
    answer:
      'Policies can specify geographic applicability, required regulatory licenses per territory, tax compliance certificates, and cross-border currency or data privacy terms. When an engagement touches multiple jurisdictions, the engine checks all applicable conditions before clearing execution.',
  },
  {
    question: 'Can policies be changed mid-project without breaking active contracts?',
    answer:
      'Yes. Every active contract references the immutable version of the policy under which it was executed. Publishing a new policy version (e.g. v4.3) applies to newly initiated engagements or triggered scope amendments, preserving contractual certainty for ongoing work.',
  },
];

export const PolicyEngineFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading, Image, and Contact link (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3 text-[#0B6E69] text-xs font-mono tracking-widest uppercase font-semibold">
                <span className="w-4 h-0.5 bg-[#0B6E69]" />
                QUESTIONS
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 tracking-tight leading-[1.08]">
                Policy Engine,
                <br />
                <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 block mt-1">
                  answered.
                </span>
              </h2>
            </div>

            {/* Photo */}
            <div className="relative h-64 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-xs">
              <Image
                src="/images/policy-engine/Compliance and finance lead.png"
                alt="Procurement & legal review"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute left-3 bottom-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md shadow-xs">
                <span className="text-gray-800 text-[11px] font-mono leading-none">
                  Photograph · Procurement &amp; legal review
                </span>
              </div>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-900 hover:text-teal-800 transition-colors"
              >
                <span>Talk to Enterprise Governance</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Accordion Items (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-stone-200 border-t border-b border-stone-200">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between text-left gap-4 focus:outline-none group"
                  >
                    <span className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-teal-800 transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors text-xs ${
                        isOpen
                          ? 'bg-gray-900 text-white'
                          : 'border border-stone-300 text-stone-500 hover:border-gray-500'
                      }`}
                    >
                      {isOpen ? '✕' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-3 pr-8 text-xs sm:text-[13px] text-stone-500 leading-relaxed">
                      {faq.answer}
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
};

export default PolicyEngineFaq;
