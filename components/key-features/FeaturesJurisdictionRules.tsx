"use client";

import React, { useState } from "react";

const REGIONS = [
  "Americas",
  "Europe",
  "Middle East",
  "Africa",
  "Asia-Pacific",
];

const JURISDICTION_SPECS = [
  {
    label: "Geography",
    desc: "Where a professional is based, where they serve, and where they're eligible.",
  },
  {
    label: "Cross-border",
    desc: "Contract, currency, data handling, tax and payment constraints shown when they matter.",
  },
  {
    label: "Language & time zone",
    desc: "Discovery attributes, where implemented.",
  },
  {
    label: "Availability",
    desc: "Payment, dispute and regulated-service differences stated per market and program.",
  },
];

export default function FeaturesJurisdictionRules() {
  const [activeRegion, setActiveRegion] = useState("Americas");

  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column (6 cols) */}
        <div className="lg:col-span-6">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#0B6657]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Global & jurisdiction-aware
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
            Global reach, local rules.
          </h2>

          {/* Subtitle */}
          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
            Global reach is never presented as universal regulatory equivalence,
            universal eligibility or universal payment-protection availability.
          </p>

          {/* Region Filter Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            {REGIONS.map((region) => {
              const isActive = activeRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setActiveRegion(region)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#10212B] text-white shadow-sm"
                      : "bg-[#F1F3F0] text-[#5A6A78] hover:text-[#0D1C27]"
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Jurisdiction Attributes Card (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="space-y-4">
            {JURISDICTION_SPECS.map((spec, idx) => (
              <div
                key={spec.label}
                className={`grid grid-cols-12 gap-4 pb-3.5 ${
                  idx !== JURISDICTION_SPECS.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <div className="col-span-4 text-xs sm:text-[13px] font-bold text-[#0D1C27]">
                  {spec.label}
                </div>
                <div className="col-span-8 text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                  {spec.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
