import React from "react";

interface ComparisonRow {
  dimension: string;
  optionA: string;
  optionB: string;
  firmOption: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "PRICE / BASIS",
    optionA: "[Price] · [basis]",
    optionB: "[Price] · [basis]",
    firmOption: "[Price] · [basis]",
  },
  {
    dimension: "MATERIAL ENTITLEMENTS",
    optionA: "[Entitlement set A]",
    optionB: "[Entitlement set B]",
    firmOption: "[Firm entitlements]",
  },
  {
    dimension: "MATERIAL LIMITS",
    optionA: "[Limit]",
    optionB: "[Limit]",
    firmOption: "[Limit · seats only if catalog defines]",
  },
  {
    dimension: "RENEWAL / TERM",
    optionA: "[From terms]",
    optionB: "[From terms]",
    firmOption: "[From terms]",
  },
  {
    dimension: "CHANGE / CANCEL",
    optionA: "[Supported options]",
    optionB: "[Supported options]",
    firmOption: "[Supported options]",
  },
  {
    dimension: "AVAILABILITY",
    optionA: "[Market/account]",
    optionB: "[Market/account]",
    firmOption: "[Firm accounts]",
  },
] as const;

export default function CompareApprovedOptions() {
  return (
    <section
      id="compare-options"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              COMPARE APPROVED OPTIONS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-4xl">
            Material differences only —{" "}
            <span className="text-[#0E5A44]">
              nothing buried in accordions.
            </span>
          </h2>
        </div>

        {/* Comparison Table Container */}
        <div className="w-full overflow-x-auto rounded-[32px] border border-black/10 shadow-xs bg-white">
          <table className="w-full text-left border-collapse min-w-[640px]">
            {/* Table Header (#F6F4EF) */}
            <thead>
              <tr className="bg-[#F6F4EF] border-b border-black/10">
                <th className="py-5 px-6 sm:px-8 text-xs font-bold text-[#111827] w-1/4">
                  Dimension
                </th>
                <th className="py-5 px-6 sm:px-8 text-xs font-bold text-[#111827] w-1/4">
                  [Option A]
                </th>
                <th className="py-5 px-6 sm:px-8 text-xs font-bold text-[#111827] w-1/4">
                  [Option B]
                </th>
                <th className="py-5 px-6 sm:px-8 text-xs font-bold text-[#111827] w-1/4">
                  [Firm option]
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-black/5 text-xs sm:text-sm">
              {COMPARISON_ROWS.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="py-4.5 px-6 sm:px-8 font-mono text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                    {row.dimension}
                  </td>
                  <td className="py-4.5 px-6 sm:px-8 text-[#374151] font-normal">
                    {row.optionA}
                  </td>
                  <td className="py-4.5 px-6 sm:px-8 text-[#374151] font-normal">
                    {row.optionB}
                  </td>
                  <td className="py-4.5 px-6 sm:px-8 text-[#374151] font-normal">
                    {row.firmOption}
                  </td>
                </tr>
              ))}
            </tbody>

            {/* Table Footer Banner (#F4EAD7) */}
            <tfoot>
              <tr className="bg-[#F4EAD7] border-t border-[#E5D7BF]">
                <td className="py-4.5 px-6 sm:px-8 font-mono text-[11px] font-bold text-[#855B14] uppercase tracking-wider">
                  RANKING / TRUST
                </td>
                <td
                  colSpan={3}
                  className="py-4.5 px-6 sm:px-8 text-xs sm:text-sm font-semibold text-[#855B14]"
                >
                  Not implied by any membership option.
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
