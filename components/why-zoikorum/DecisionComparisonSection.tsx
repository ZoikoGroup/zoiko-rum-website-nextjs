"use client";

import React from "react";

interface ComparisonRow {
  dimension: string;
  directoryModel: string;
  fragmentedStack: string;
  zoikorumIntent: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "DISCOVERY",
    directoryModel: "Primary strength.",
    fragmentedStack: "Usually external.",
    zoikorumIntent: "Marketplace discovery remains first-class.",
  },
  {
    dimension: "TRUST SIGNALS",
    directoryModel: "Often profile/review-led.",
    fragmentedStack: "May require manual checks.",
    zoikorumIntent: "Explicit, source-qualified trust dimensions.",
  },
  {
    dimension: "SCOPE / CONTRACT",
    directoryModel: "Typically leaves the platform.",
    fragmentedStack: "Separate document/e-sign tools.",
    zoikorumIntent: "Connected, governed engagement objects.",
  },
  {
    dimension: "APPROVALS",
    directoryModel: "Limited or external.",
    fragmentedStack: "Email, workflow or spreadsheet.",
    zoikorumIntent: "Can remain tied to engagement context.",
  },
  {
    dimension: "PAYMENT STATE",
    directoryModel: "May be simple checkout or external.",
    fragmentedStack: "Separate provider/system.",
    zoikorumIntent: "Can connect to milestone/approval state where supported.",
  },
  {
    dimension: "RECORDS",
    directoryModel: "Profile/message history at best.",
    fragmentedStack: "Scattered across systems.",
    zoikorumIntent: "Designed for a coherent engagement record.",
  },
  {
    dimension: "ENTERPRISE GOVERNANCE",
    directoryModel: "Varies.",
    fragmentedStack: "Possible but integration-heavy.",
    zoikorumIntent: "Explicit enterprise pathway and ownership boundaries.",
  },
] as const;

export default function DecisionComparisonSection() {
  return (
    <section
      id="decision-comparison"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              DECISION COMPARISON
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Directory, fragmented stack — <br />
            <span className="text-[#0E5A44]">or one governed engagement.</span>
          </h2>
        </div>

        {/* Modular Comparison Table */}
        <div className="w-full overflow-x-auto rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] bg-white">
          <table className="w-full text-left border-collapse min-w-[760px]">
            {/* Table Header */}
            <thead>
              <tr className="border-b border-black/10 text-xs sm:text-sm font-bold text-[#111827]">
                {/* Columns 1–3 Header: #F6F4EF */}
                <th className="py-4.5 px-6 bg-[#F6F4EF] w-[20%] rounded-tl-[27px]">
                  Dimension
                </th>
                <th className="py-4.5 px-6 bg-[#F6F4EF] w-[26%]">
                  Directory / listing model
                </th>
                <th className="py-4.5 px-6 bg-[#F6F4EF] w-[26%]">
                  Fragmented tool stack
                </th>
                {/* Column 4 Header: #0A6660 with text-white */}
                <th className="py-4.5 px-6 bg-[#0A6660] text-white w-[28%] rounded-tr-[27px] font-bold">
                  Zoikorum design intent
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-black/10 text-xs sm:text-[13px]">
              {COMPARISON_ROWS.map((row, idx) => {
                const isLast = idx === COMPARISON_ROWS.length - 1;

                return (
                  <tr
                    key={idx}
                    className="transition-colors hover:bg-gray-50/50"
                  >
                    {/* Dimension Column */}
                    <td className="py-4 px-6 font-mono font-bold tracking-wider text-[#6B7280] uppercase bg-white">
                      {row.dimension}
                    </td>

                    {/* Directory / Listing Model Column */}
                    <td className="py-4 px-6 text-[#374151] font-normal leading-relaxed bg-white">
                      {row.directoryModel}
                    </td>

                    {/* Fragmented Tool Stack Column */}
                    <td className="py-4 px-6 text-[#374151] font-normal leading-relaxed bg-white">
                      {row.fragmentedStack}
                    </td>

                    {/* Zoikorum Design Intent Column: #E1EEEB Background */}
                    <td
                      className={`py-4 px-6 text-[#0A3D39] font-semibold leading-relaxed bg-[#E1EEEB] ${
                        isLast ? "rounded-br-[27px]" : ""
                      }`}
                    >
                      {row.zoikorumIntent}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Disclaimer Footer Note */}
        <p className="text-[11px] font-normal text-[#6B7280] font-mono leading-relaxed">
          This is an experience-model comparison, not a factual claim about
          every directory, marketplace or software stack.
        </p>
      </div>
    </section>
  );
}
