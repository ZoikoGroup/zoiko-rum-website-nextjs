"use client";

import React from "react";
import { Check } from "lucide-react";

export default function FeaturesAssistiveAI() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Responsible AI assistance
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-8">
          Assistive intelligence. Accountable decisions.
        </h2>

        {/* Grid: 2 Columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: 2 Sub-columns (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Sub-col 1: AI may assist */}
            <div>
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-2.5">
                AI may assist
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Translating needs into skills, surfacing professionals,
                summarizing proposals, drafting, explaining matches, and
                non-consequential risk signals.
              </p>
            </div>

            {/* Sub-col 2: Never the final authority for */}
            <div>
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-2.5">
                Never the final authority for
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Selection, contract approval, credential verification, payment
                release, disputes, exceptions or suspension.
              </p>
            </div>
          </div>

          {/* Right Column: Match Explainer Card Mockup (5 cols) */}
          <div className="lg:col-span-5 bg-[#F8FAF9] rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-bold text-[#0D1C27]">
                Why this match?
              </h4>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F3E8FF] text-[#7E22CE]">
                AI-assisted
              </span>
            </div>

            <div className="space-y-2.5 text-xs sm:text-[13px]">
              <div className="flex items-center gap-2 text-[#2C3E4D]">
                <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                <span>Offers privacy counsel, matching your search</span>
              </div>

              <div className="flex items-center gap-2 text-[#2C3E4D]">
                <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                <span>Serves the EU</span>
              </div>

              <div className="flex items-center gap-2 text-[#2C3E4D]">
                <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                <span>Credential verified for this jurisdiction</span>
              </div>

              <div className="flex items-center gap-2 text-[#718796] pt-1">
                <span className="text-gray-400 font-bold">—</span>
                <span>Not used: anything about your organization's private policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
