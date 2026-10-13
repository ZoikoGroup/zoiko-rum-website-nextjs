"use client";

import React from "react";

const REQUIREMENTS_ROWS = [
  {
    provide: "Profile basics",
    covers: "Who you are, what you do, and where and how you work",
    notPromised: "Publication before review and readiness",
  },
  {
    provide: "Services & capabilities",
    covers: "The services, outcomes and expertise you intend to offer",
    notPromised: "Every category supported in every market",
  },
  {
    provide: "Relevant verification",
    covers:
      "Identity, credentials, professional standing or other evidence where relevant",
    notPromised: "A single universal checklist",
  },
  {
    provide: "Service geography",
    covers: "Where you’ll provide each service, and any eligibility context",
    notPromised: "Cross-border portability",
  },
  {
    provide: "Commercial display",
    covers: "An approved rate, starting price or quote model where supported",
    notPromised: "Income, fees or payouts",
  },
  {
    provide: "Availability",
    covers: "Your current availability and work mode",
    notPromised: "Buyer demand",
  },
  {
    provide: "Declarations",
    covers:
      "Accuracy, authority, marketplace terms and professional acknowledgments",
    notPromised: "Hidden consent or bundled marketing opt-in",
  },
] as const;

export default function ProfessionalWhatYouNeed() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-6xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              What you’ll need
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Know what you’ll need before you begin.
          </h2>

          <p className="text-gray-600 max-w-xl text-base md:text-lg leading-relaxed">
            Requirements depend on your services and where you work. Here’s what
            to expect, and what isn’t promised.
          </p>
        </div>

        {/* Requirements Table */}
        <div className="w-full bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              {/* Table Header */}
              <thead>
                <tr className="border-b border-gray-200/80 text-xs sm:text-sm font-bold text-[#0E2430]">
                  <th className="py-5 px-6 md:px-8 w-1/4">
                    You’ll provide
                  </th>
                  <th className="py-5 px-6 md:px-8 w-5/12">
                    What it covers
                  </th>
                  <th className="py-5 px-6 md:px-8 w-1/3">
                    Not promised
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {REQUIREMENTS_ROWS.map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    {/* You'll provide */}
                    <td className="py-4.5 px-6 md:px-8 font-bold text-[#0E2430]">
                      {row.provide}
                    </td>

                    {/* What it covers */}
                    <td className="py-4.5 px-6 md:px-8 text-gray-600 leading-relaxed">
                      {row.covers}
                    </td>

                    {/* Not promised */}
                    <td className="py-4.5 px-6 md:px-8 text-gray-500 leading-relaxed">
                      {row.notPromised}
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
