"use client";

import React, { useState } from "react";
import Image from "next/image";

interface StatePill {
  id: string;
  label: string;
  meaning: string;
  takeaway: string;
}

const STATE_PILLS: StatePill[] = [
  {
    id: "draft",
    label: "Draft",
    meaning: "REPORT PREPARATION IN PROGRESS.",
    takeaway: "UNSUBMITTED REPORT - NOT YET RECEIVED BY THE AUTHORITY.",
  },
  {
    id: "received",
    label: "Received",
    meaning: "THE AUTHORITATIVE SERVICE CONFIRMED INTAKE.",
    takeaway: "YOUR REPORT WAS RECORDED - NO CONCLUSION IMPLIED.",
  },
  {
    id: "routed",
    label: "Routed",
    meaning: "ASSIGNED TO SPECIALIST REVIEW ROUTE.",
    takeaway: "REPORT TRANSFERRED TO APPROPRIATE GOVERNANCE TEAM.",
  },
  {
    id: "info-requested",
    label: "Information requested",
    meaning: "ADDITIONAL SAFE CONTEXT NEEDED FROM SUBMITTER.",
    takeaway: "AWAITING SPECIFIC REFERENCE OR CONTEXTUAL CLARIFICATION.",
  },
  {
    id: "under-review",
    label: "Under review",
    meaning: "SPECIALIST EVALUATION OF RECORD IN PROGRESS.",
    takeaway: "CASE IS ACTIVE - NO PUBLIC OR SIDE EFFECTS GUARANTEED.",
  },
  {
    id: "action-recorded",
    label: "Action recorded",
    meaning: "GOVERNED RECORDING OF RESOLUTION OR STEP.",
    takeaway: "APPROPRIATE POLICY ACTION HAS BEEN LOGGED BY AUTHORITY.",
  },
  {
    id: "closed",
    label: "Closed",
    meaning: "CASE WORKFLOW CONCLUDED BY GOVERNING TERMS.",
    takeaway: "REVIEW CYCLE COMPLETE - RECORD ARCHIVED PER POLICY.",
  },
  {
    id: "restricted",
    label: "Restricted",
    meaning: "LIMITED VISIBILITY DUE TO PRIVACY & FAIRNESS RULES.",
    takeaway: "CONFIDENTIAL TREATMENT APPLIED BY GOVERNANCE POLICY.",
  },
];

export default function AfterYouSubmitSection() {
  const [activeStateId, setActiveStateId] = useState<string>("received");

  const activeState =
    STATE_PILLS.find((pill) => pill.id === activeStateId) || STATE_PILLS[1];

  return (
    <section
      id="after-you-submit"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Block */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              AFTER YOU SUBMIT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Know what was received — <br />
            <span className="text-[#0E5A44]">
              without promising an outcome.
            </span>
          </h2>
        </div>

        {/* Master-Detail Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Interactive State Pills & Info Cards */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Interactive State Filter Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {STATE_PILLS.map((pill) => {
                const isActive = activeStateId === pill.id;

                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setActiveStateId(pill.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      isActive
                        ? "bg-[#0F151B] text-white border-[#0F151B] shadow-sm"
                        : "bg-white text-[#4B5563] border-black/10 hover:border-black/20 hover:text-[#111827]"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* State Detail Cards: MEANING vs WHAT YOU CAN TAKE FROM IT */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* MEANING Card */}
              <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                  MEANING
                </span>
                <p className="text-xs font-mono font-medium text-[#111827] leading-relaxed uppercase">
                  {activeState.meaning}
                </p>
              </div>

              {/* WHAT YOU CAN TAKE FROM IT Card */}
              <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                  WHAT YOU CAN TAKE FROM IT
                </span>
                <p className="text-xs font-mono font-medium text-[#111827] leading-relaxed uppercase">
                  {activeState.takeaway}
                </p>
              </div>
            </div>

            {/* Bottom Warning Banner: No timing promise */}
            <div className="bg-[#FAF3E8] rounded-[20px] p-4 sm:p-5 border border-[#855B14]/20 text-[#855B14]">
              <p className="text-xs font-normal leading-relaxed">
                <strong className="font-bold">No timing promise</strong> · Any
                timing, process or action shown comes from the applicable
                workflow and governing terms.
              </p>
            </div>
          </div>

          {/* Right Column: Context Image Card */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-[5/4] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
            <Image
              src="/images/rep/8.png"
              alt="Platform user checking submitted report status on laptop at outdoor workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
