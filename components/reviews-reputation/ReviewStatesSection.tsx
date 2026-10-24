"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ReviewStateOption {
  id: string;
  label: string;
  meaning: string;
  uiTreatment: string;
  mustNotMean: string;
}

const REVIEW_STATES: ReviewStateOption[] = [
  {
    id: "not-available",
    label: "Not available",
    meaning: "NO GOVERNING REVIEWS METHODOLOGY AVAILABLE FOR THIS CONTEXT.",
    uiTreatment: "INFORMATIONAL NOTICE STATE.",
    mustNotMean: "UNRATED OR POOR QUALITY.",
  },
  {
    id: "no-reviews-yet",
    label: "No reviews yet",
    meaning: "NO VISIBLE AUTHORITATIVE REVIEWS IN THE CURRENT SCOPE.",
    uiTreatment: "NEUTRAL EMPTY STATE.",
    mustNotMean: "LOW QUALITY OR UNTRUSTED.",
  },
  {
    id: "available-current",
    label: "Available / current",
    meaning: "ACTIVE REVIEWS COMPLY WITH THE CURRENT METHODOLOGY.",
    uiTreatment: "STANDARD RATING DISPLAY.",
    mustNotMean: "PERFECT OR UNQUESTIONABLE PERFORMANCE.",
  },
  {
    id: "under-review",
    label: "Under review",
    meaning: "TEMPORARY INVESTIGATION OF REVIEW INTEGRITY OR CONTENT.",
    uiTreatment: "PENDING REVIEW MARKER.",
    mustNotMean: "CONFIRMED FRAUD OR PENALTY.",
  },
  {
    id: "restricted",
    label: "Restricted",
    meaning: "REVIEW DISPLAY LIMITED BY POLICY OR LEGAL REQUIREMENT.",
    uiTreatment: "RESTRICTED ACCESS BADGE.",
    mustNotMean: "SILENT DELETION OR ALTERATION.",
  },
  {
    id: "updated-corrected",
    label: "Updated / corrected",
    meaning: "REVIEW CONTENT AMENDED THROUGH AN AUTHORIZED PROCESS.",
    uiTreatment: "REVISED STATUS INDICATOR.",
    mustNotMean: "FABRICATED REVISION HISTORY.",
  },
  {
    id: "disputed-contested",
    label: "Disputed / contested",
    meaning: "FEEDBACK SUBJECT TO FORMAL DISPUTE RESOLUTION.",
    uiTreatment: "CONTESTED STATUS MARKER.",
    mustNotMean: "AUTOMATIC REMOVAL OF FEEDBACK.",
  },
  {
    id: "source-unavailable",
    label: "Source unavailable",
    meaning: "ORIGINATING WORKFLOW SOURCE CANNOT BE VERIFIED.",
    uiTreatment: "UNVERIFIED SOURCE WARNING.",
    mustNotMean: "CONFIRMED INVALIDITY.",
  },
] as const;

export default function ReviewStatesSection() {
  const [selectedStateId, setSelectedStateId] =
    useState<string>("no-reviews-yet");

  const activeState =
    REVIEW_STATES.find((s) => s.id === selectedStateId) || REVIEW_STATES[1];

  return (
    <section
      id="review-states"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              REVIEW STATES
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Eight states — <span className="text-[#0E5A44]">none of</span>{" "}
            <br />
            <span className="text-[#0E5A44]">them a hidden verdict.</span>
          </h2>
        </div>

        {/* Interactive States Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Pill Selectors, 3 Info Cards & Data Doctrine */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* 8 State Filter Buttons / Pills */}
            <div className="flex flex-wrap gap-2.5">
              {REVIEW_STATES.map((state) => {
                const isSelected = state.id === selectedStateId;

                return (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => setSelectedStateId(state.id)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#0F151B] text-white border-[#0F151B] shadow-xs"
                        : "bg-white text-[#111827] border-black/10 hover:bg-gray-50"
                    }`}
                  >
                    {state.label}
                  </button>
                );
              })}
            </div>

            {/* 3 Key Detail Cards for Selected State */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Meaning Card */}
              <div className="bg-white rounded-2xl p-5 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                  MEANING
                </span>
                <p className="text-xs font-mono font-bold text-[#374151] leading-relaxed">
                  {activeState.meaning}
                </p>
              </div>

              {/* UI Treatment Card */}
              <div className="bg-white rounded-2xl p-5 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                  UI TREATMENT
                </span>
                <p className="text-xs font-mono font-bold text-[#374151] leading-relaxed">
                  {activeState.uiTreatment}
                </p>
              </div>

              {/* Must Not Mean Card */}
              <div className="bg-white rounded-2xl p-5 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#855B14] uppercase">
                  MUST NOT MEAN
                </span>
                <p className="text-xs font-mono font-bold text-[#855B14] leading-relaxed">
                  {activeState.mustNotMean}
                </p>
              </div>
            </div>

            {/* Data Doctrine Box */}
            <div className="bg-[#FAF3E8] rounded-2xl p-5 border border-[#855B14]/20 text-xs text-[#855B14] leading-relaxed font-normal">
              <strong className="font-bold">Data doctrine ·</strong> A summary
              may be recalculated; a historical review is never silently
              rewritten to make a summary look stable.
            </div>
          </div>

          {/* Right Column: Context Image Box */}
          <div className="lg:col-span-5 relative min-h-[440px] lg:min-h-[480px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
            <Image
              src="/images/rev/4.png"
              alt="Collaborative team discussing review state parameters and data integrity"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
