"use client";

import React from "react";

const JURISDICTION_RULES = [
  {
    topic: "Eligibility",
    rule: "Depends on jurisdiction, service type, buyer policy and engagement.",
  },
  {
    topic: "Regulated services",
    rule: "Legal, accounting, tax, investment, medical and similar services aren't universally portable.",
  },
  {
    topic: "Payments",
    rule: "Protection, providers, fees and availability reflect the market and engagement.",
  },
  {
    topic: "Privacy",
    rule: "Jurisdiction-specific information and controls appear where applicable.",
  },
  {
    topic: "Availability",
    rule: "Unavailable controls are disclosed before you rely on them.",
  },
];

export default function SecurityJurisdictions() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Heading & Explanation (6 cols) */}
        <div className="lg:col-span-6">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#0B6657]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Jurisdiction-aware compliance
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight leading-[1.12] mb-4">
            Global reach doesn't make rules identical.
          </h2>

          {/* Description */}
          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed max-w-xl">
            ZoikoRum makes no blanket “globally compliant” or “regulator-approved”
            claims. When a control isn't available in your region or program,
            you're told before you rely on it.
          </p>
        </div>

        {/* Right Column: Rules Card (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="space-y-4">
            {JURISDICTION_RULES.map((item, idx) => (
              <div
                key={item.topic}
                className={`grid grid-cols-12 gap-4 pb-3.5 ${
                  idx !== JURISDICTION_RULES.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <div className="col-span-4 text-xs sm:text-[13px] font-bold text-[#0D1C27]">
                  {item.topic}
                </div>
                <div className="col-span-8 text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                  {item.rule}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
