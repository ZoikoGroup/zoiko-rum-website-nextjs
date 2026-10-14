"use client";

import React from "react";

const CAPABILITY_ROWS = [
  {
    capability: "Discovery",
    meaning: "Find specialist expertise quickly.",
  },
  {
    capability: "Trust",
    meaning: "Review explicit trust dimensions.",
  },
  {
    capability: "Scope & proposals",
    meaning: "Clarify outcome and terms.",
  },
  {
    capability: "Contracts",
    meaning: "Execute a clear agreement.",
  },
  {
    capability: "Delivery",
    meaning: "Review milestones and acceptance.",
  },
  {
    capability: "Payment",
    meaning: "Use a supported protection workflow.",
  },
  {
    capability: "Records",
    meaning: "Retain a coherent engagement record.",
  },
];

export default function FeaturesCapabilityAudience() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Capability by audience
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          What each capability means for you.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-10 max-w-2xl">
          Relevance, not plan access. Entitlements are defined on Pricing and in the product.
        </p>

        {/* Table Container Card */}
        <div className="bg-white rounded-[24px] border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden max-w-5xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <tbody className="divide-y divide-gray-100 text-[#3B4D5B]">
                {CAPABILITY_ROWS.map((row) => (
                  <tr
                    key={row.capability}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-[#0D1C27] w-[30%]">
                      {row.capability}
                    </td>
                    <td className="py-4 px-6 text-[#5A6A78] leading-relaxed w-[70%]">
                      {row.meaning}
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
