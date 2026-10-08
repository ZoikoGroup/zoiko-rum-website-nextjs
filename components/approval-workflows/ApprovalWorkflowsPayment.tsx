"use client";

import React from "react";
import Image from "next/image";

const paymentCards = [
  {
    title: "Milestone Acceptance",
    domain: "APPROVAL WORKFLOWS",
    description: "Routes deliverable acceptance to designated technical stakeholder.",
    domainVariant: "workflows",
  },
  {
    title: "Funds Movement",
    domain: "PAYMENT PROTECTION",
    description: "Executes escrow release upon completed approval signature event.",
    domainVariant: "payment",
  },
  {
    title: "Partial Sign-off",
    domain: "APPROVAL WORKFLOWS",
    description: "Authorizes pro-rata milestone payouts for phased deliverable completions.",
    domainVariant: "workflows",
  },
  {
    title: "Dispute Escalation",
    domain: "PAYMENT PROTECTION",
    description: "Freezes payment disbursement while retaining all immutable approval audit records.",
    domainVariant: "payment",
  },
];

export default function ApprovalWorkflowsPayment() {
  return (
    <section className="w-full bg-white py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              MILESTONES, ACCEPTANCE &amp; PAYMENT
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[1.1] tracking-tight">
                A decision, <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  not money movement.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-relaxed">
                Approval Workflows verifies organizational consensus. Payment Protection executes the financial hold
                and release.
              </p>
            </div>
          </div>
        </div>

        {/* Top Feature Banner Card with Photo */}
        <div className="p-6 bg-[#FBFBFA] rounded-[24px] outline outline-1 outline-stone-300 flex flex-col md:flex-row items-center gap-6 mb-8 shadow-xs">
          <div className="relative w-full md:w-64 h-40 bg-stone-300 rounded-2xl overflow-hidden shrink-0">
            <Image
              src="/images/approval-workflows/image (15).png"
              alt="Scope & Acceptance Checklist Review"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 256px"
            />
          </div>

          <div className="flex-1">
            <p className="text-gray-900 text-base sm:text-lg font-normal font-['Geist'] leading-relaxed">
              <span className="font-semibold">Approval Workflows captures authorized business acceptance. </span>
              Payment Protection remains the sole owner of escrow holds, releases, banking settlement, provider
              disbursement, and dispute resolution.
            </p>
          </div>
        </div>

        {/* 4 Checkpoint Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {paymentCards.map((card, idx) => (
            <div
              key={idx}
              className="p-6 bg-white rounded-2xl outline outline-1 outline-stone-300 flex flex-col justify-between gap-4 shadow-2xs hover:shadow-sm transition-shadow"
            >
              <div>
                <h3 className="text-gray-900 text-base font-semibold font-['Geist'] leading-snug">
                  {card.title}
                </h3>
                <div className="mt-2 text-zinc-500 text-[10px] font-normal uppercase tracking-wider">
                  {card.domain}
                </div>
              </div>

              <p className="text-gray-600 text-xs sm:text-sm font-normal font-['Geist'] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
