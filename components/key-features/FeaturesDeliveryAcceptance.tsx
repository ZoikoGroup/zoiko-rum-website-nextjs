"use client";

import React, { useState } from "react";

interface MilestoneState {
  stateNumber: number;
  label: string;
  title: string;
  description: string;
  buyerSees: string;
  professionalSees: string;
  onRecord: string;
}

const MILESTONE_STATES: MilestoneState[] = [
  {
    stateNumber: 1,
    label: "Not started",
    title: "Not started",
    description:
      "Milestone has been defined and scheduled, but work has not yet commenced.",
    buyerSees: "Milestone scheduled.",
    professionalSees: "Ready to begin upon authorization.",
    onRecord: "Scheduled timeline and acceptance criteria.",
  },
  {
    stateNumber: 2,
    label: "In progress",
    title: "In progress",
    description:
      "Milestone funding is confirmed and active delivery is underway.",
    buyerSees: "Delivery in progress; funds protected.",
    professionalSees: "Active work authorized.",
    onRecord: "Funding confirmation and activation timestamp.",
  },
  {
    stateNumber: 3,
    label: "Submitted",
    title: "Submitted",
    description:
      "The professional has submitted evidence; the buyer's review is pending.",
    buyerSees: "Submitted evidence review.",
    professionalSees: "Review pending.",
    onRecord: "Submission revision and timestamp.",
  },
  {
    stateNumber: 4,
    label: "Changes requested",
    title: "Changes requested",
    description:
      "The buyer has requested revisions against the specific agreed acceptance criteria.",
    buyerSees: "Revision notes and specific criteria feedback.",
    professionalSees: "Actionable revision requirements.",
    onRecord: "Revision request record and version delta.",
  },
  {
    stateNumber: 5,
    label: "Accepted",
    title: "Accepted",
    description:
      "Deliverables meet acceptance criteria; payment release is authorized.",
    buyerSees: "Accepted deliverables and receipt.",
    professionalSees: "Milestone approved; release processed.",
    onRecord: "Acceptance sign-off, invoice and payment record.",
  },
  {
    stateNumber: 6,
    label: "Disputed or hold",
    title: "Disputed or hold",
    description:
      "Engagement hold triggered or dispute intake opened for structured resolution.",
    buyerSees: "Dispute intake details and evidence log.",
    professionalSees: "Mediation status and submitted evidence.",
    onRecord: "Complete chronology and dispute audit record.",
  },
];

export default function FeaturesDeliveryAcceptance() {
  const [activeStateIndex, setActiveStateIndex] = useState(2); // Index 2 is "Submitted"
  const current = MILESTONE_STATES[activeStateIndex];

  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Step Number Tag */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
            5
          </span>
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Deliver & accept with clarity
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          Make delivery, evidence and acceptance<br className="hidden sm:inline" /> explicit.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-12 max-w-3xl">
          Professionals submit evidence against agreed criteria; buyers review and
          accept. Not every message becomes evidence, only linked decisions and
          submissions. Select a state to see how it's treated.
        </p>

        {/* 6-State Stepper Timeline */}
        <div className="relative mb-10 max-w-4xl mx-auto overflow-x-auto pb-4 no-scrollbar">
          <div className="min-w-[580px] relative">
            {/* Connecting Horizontal Line */}
            <div className="absolute top-[18px] left-[5%] right-[5%] h-[2px] bg-gray-300/80 -z-0" />

            {/* Step items */}
            <div className="relative z-10 flex items-center justify-between">
              {MILESTONE_STATES.map((s, idx) => {
                const isActive = idx === activeStateIndex;
                return (
                  <button
                    key={s.stateNumber}
                    type="button"
                    onClick={() => setActiveStateIndex(idx)}
                    className="flex flex-col items-center group cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                        isActive
                          ? "bg-[#0B6657] text-white shadow-md ring-4 ring-[#0B6657]/15"
                          : "bg-white text-[#5A6A78] border border-gray-300 hover:border-[#0B6657] hover:text-[#0D1C27]"
                      }`}
                    >
                      {s.stateNumber}
                    </div>
                    <span
                      className={`text-xs mt-2 font-semibold transition-colors text-center max-w-[90px] ${
                        isActive
                          ? "text-[#0D1C27]"
                          : "text-[#5A6A78] group-hover:text-[#0D1C27]"
                      }`}
                    >
                      {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active State Detail Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3.5 h-[2px] bg-[#0B6657]" />
              <span className="text-xs font-bold text-[#0B6657] tracking-wider uppercase">
                Milestone state {current.stateNumber} of 6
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
            {/* Box 1: Buyer sees */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[96px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                Buyer sees
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-relaxed">
                {current.buyerSees}
              </p>
            </div>

            {/* Box 2: Professional sees */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[96px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                Professional sees
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-relaxed">
                {current.professionalSees}
              </p>
            </div>

            {/* Box 3: On the record */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[96px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                On the record
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-relaxed">
                {current.onRecord}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
