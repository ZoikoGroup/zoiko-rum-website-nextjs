"use client";

import React from "react";

const COMPARISON_ROWS = [
  {
    dimension: "What is evaluated",
    verification:
      "Professional identity, credentials, eligibility, standing and delivery signals, as supported.",
    security:
      "Access, data handling, administrative controls and platform assurance.",
  },
  {
    dimension: "What a status means",
    verification:
      "Only what was actually checked; currentness and jurisdiction matter.",
    security:
      "Only the implemented controls or published evidence it describes.",
  },
  {
    dimension: "Can one replace the other?",
    verification:
      "No. Verifying a professional doesn't prove platform security.",
    security:
      "No. Platform security doesn't prove a professional is right for your engagement.",
  },
];

export default function SecurityVettedVsSecure() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Verification is not security
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          “Vetted” and “secure” answer different questions.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-10 max-w-2xl">
          Professional verification and platform security are separate. Neither stands in for the other.
        </p>

        {/* Table Container Card */}
        <div className="bg-white rounded-[24px] border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-gray-100 bg-[#FCFCFB]">
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[24%]">
                    {/* Empty dimension header */}
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[38%]">
                    Verification & trust
                  </th>
                  <th className="py-4 px-6 font-bold text-[#0D1C27] w-[38%]">
                    Security & privacy
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[#3B4D5B]">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.dimension}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-[#0D1C27] align-top">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-6 text-[#455A64] leading-relaxed align-top">
                      {row.verification}
                    </td>
                    <td className="py-4 px-6 text-[#455A64] leading-relaxed align-top">
                      {row.security}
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
