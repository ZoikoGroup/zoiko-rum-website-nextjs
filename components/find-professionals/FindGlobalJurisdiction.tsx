"use client";

import React from "react";

const JURISDICTION_COLUMNS = [
  {
    title: "Based in",
    description:
      "Where the professional or firm is located. It doesn't determine eligibility.",
  },
  {
    title: "Serves",
    description: "Where they state, or are approved, to provide the service.",
  },
  {
    title: "Eligible for",
    description:
      "Jurisdiction-specific status for regulated services, shown where it applies. Contract, currency and data-handling notes appear when they matter.",
  },
] as const;

export default function FindGlobalJurisdiction() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-4xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Global, jurisdiction-aware discovery
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Expertise can be global. Eligibility must still be precise.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Where a professional is based, where they provide a service, and
            where they're eligible are three different things.
          </p>
        </div>

        {/* 3-Column Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full">
          {JURISDICTION_COLUMNS.map((col, idx) => (
            <div key={idx} className="flex flex-col items-start text-left">
              <div className="w-full h-[2px] bg-[#10212B] mb-6" />
              <h3 className="text-lg font-bold text-[#0E2430] mb-2">
                {col.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {col.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
