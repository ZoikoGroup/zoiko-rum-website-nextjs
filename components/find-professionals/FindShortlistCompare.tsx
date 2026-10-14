"use client";

import React from "react";

const COMPARISON_ROWS = [
  {
    label: "Capabilities",
    col1: "CFO advisory, FP&A, fundraising",
    col2: "CFO advisory, controls, audit support",
    col3: "FP&A, fundraising, modeling",
  },
  {
    label: "Serves",
    col1: "US, Canada · Remote",
    col2: "US · Hybrid",
    col3: "US, Canada · Remote",
  },
  {
    label: "Trust facts",
    col1: "Identity ✓ · CPA licence ✓",
    col2: "Entity ✓ · Insurance not provided",
    col3: "Identity ✓ · Credential in review",
  },
  {
    label: "Availability",
    col1: "From 3 Nov",
    col2: "Available now",
    col3: "Not specified",
  },
  {
    label: "Pricing",
    col1: "From USD [amount]",
    col2: "Contact for quote",
    col3: "Not shown",
  },
  {
    label: "Platform history",
    col1: "4 completed engagements",
    col2: "None yet",
    col3: "None yet",
  },
  {
    label: "Your notes",
    col1: "Private",
    col2: "Private",
    col3: "Private",
  },
] as const;

export default function FindShortlistCompare() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Shortlist & compare
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Compare professional context, not a hidden score.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Your shortlist is private. Missing information shows as missing.
            There’s no automatic winner.
          </p>
        </div>

        {/* Comparison Table Card */}
        <div className="w-full bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[768px]">
              {/* Table Header */}
              <thead>
                <tr className="border-b border-gray-200/80 text-xs sm:text-sm text-[#0E2430]">
                  <th className="py-6 px-6 md:px-8 w-1/4"></th>

                  {/* Column 1 */}
                  <th className="py-6 px-6 md:px-8 w-1/4 font-bold">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm md:text-base">
                        Priya Raman
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-600 uppercase tracking-wider">
                        Professional
                      </span>
                    </div>
                  </th>

                  {/* Column 2 */}
                  <th className="py-6 px-6 md:px-8 w-1/4 font-bold">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm md:text-base">
                        Ledgerline Advisory
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-600 uppercase tracking-wider">
                        Firm
                      </span>
                    </div>
                  </th>

                  {/* Column 3 */}
                  <th className="py-6 px-6 md:px-8 w-1/4 font-bold">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm md:text-base">
                        Daniel Okafor
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-600 uppercase tracking-wider">
                        Professional
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    {/* Row Label */}
                    <td className="py-4.5 px-6 md:px-8 font-semibold text-gray-500">
                      {row.label}
                    </td>

                    {/* Column 1 Value */}
                    <td className="py-4.5 px-6 md:px-8 text-[#0E2430] font-medium leading-relaxed">
                      {row.col1}
                    </td>

                    {/* Column 2 Value */}
                    <td className="py-4.5 px-6 md:px-8 text-[#0E2430] font-medium leading-relaxed">
                      {row.col2}
                    </td>

                    {/* Column 3 Value */}
                    <td className="py-4.5 px-6 md:px-8 text-[#0E2430] font-medium leading-relaxed">
                      {row.col3}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
