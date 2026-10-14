"use client";

import React, { useState } from "react";
import Link from "next/link";

interface StepData {
  step: number;
  label: string;
  title: string;
  description: string;
  you: string;
  zoikorum: string;
  learnMoreText: string;
  learnMoreHref: string;
}

const STEPS: StepData[] = [
  {
    step: 1,
    label: "Discover",
    title: "Discover",
    description: "Search by discipline, industry, location and scope.",
    you: "Search and shortlist professionals.",
    zoikorum: "Marketplace discovery and proposals.",
    learnMoreText: "Explore professionals",
    learnMoreHref: "/find-professionals",
  },
  {
    step: 2,
    label: "Verify",
    title: "Verify",
    description: "Confirm qualifications, compliance, identity and jurisdiction fit before engagement.",
    you: "Review credentials and verification status.",
    zoikorum: "Independent credential review and checks.",
    learnMoreText: "Verification standards",
    learnMoreHref: "/trust",
  },
  {
    step: 3,
    label: "Agree",
    title: "Agree",
    description: "Establish clear milestone deliverables, scope, legal terms and fee schedule.",
    you: "Approve Statement of Work and milestones.",
    zoikorum: "Governed contract templates and signatures.",
    learnMoreText: "Contract controls",
    learnMoreHref: "/contracts-and-controls",
  },
  {
    step: 4,
    label: "Fund & deliver",
    title: "Fund & deliver",
    description: "Lock milestone funds in protected escrow and inspect submitted work before sign-off.",
    you: "Authorize funding and review deliverables.",
    zoikorum: "Payment protection and release gates.",
    learnMoreText: "Milestone escrow",
    learnMoreHref: "/escrow-protection",
  },
  {
    step: 5,
    label: "Record",
    title: "Record",
    description: "Maintain audit-ready records, receipts, dispute intake and verified ratings.",
    you: "Export compliant records and rate outcomes.",
    zoikorum: "Defensible audit trail and consolidated records.",
    learnMoreText: "Audit and reporting",
    learnMoreHref: "/audit-and-reporting",
  },
];

export default function PricingWorkflow() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const current = STEPS[activeStepIndex];

  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/60">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            What the platform fee supports
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-2">
          How a governed engagement works.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-12">
          ZoikoRum runs the structure around the work. The professional does the work.
        </p>

        {/* Timeline Stepper */}
        <div className="relative mb-10 max-w-4xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-[18px] left-[5%] right-[5%] h-[2px] bg-gray-300/80 -z-0" />

          {/* Step Circles Grid */}
          <div className="relative z-10 flex items-center justify-between">
            {STEPS.map((s, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className="flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6657] text-white shadow-md ring-4 ring-[#0B6657]/15"
                        : "bg-white text-[#5A6A78] border border-gray-300 hover:border-[#0B6657] hover:text-[#0D1C27]"
                    }`}
                  >
                    {s.step}
                  </div>
                  <span
                    className={`text-xs mt-2 font-semibold transition-colors text-center ${
                      isActive ? "text-[#0D1C27]" : "text-[#5A6A78] group-hover:text-[#0D1C27]"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Content Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Left Column: Step Description (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3.5 h-[2px] bg-[#0B6657]" />
              <span className="text-xs font-bold text-[#0B6657] tracking-wider uppercase">
                Step {current.step} of 5
              </span>
            </div>

            <h3 className="text-2xl sm:text-[28px] font-bold text-[#0D1C27] mb-2.5">
              {current.title}
            </h3>

            <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Right Column: 3 Mini Boxes (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Box 1: You */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[96px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                You
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-snug">
                {current.you}
              </p>
            </div>

            {/* Box 2: ZoikoRum provides */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[96px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                ZoikoRum provides
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-snug">
                {current.zoikorum}
              </p>
            </div>

            {/* Box 3: Learn more */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[96px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                Learn more
              </span>
              <Link
                href={current.learnMoreHref}
                className="text-xs text-[#2C3E4D] font-medium leading-snug hover:text-[#0B6657] underline underline-offset-2 transition-colors"
              >
                {current.learnMoreText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
