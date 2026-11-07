"use client";

import React from "react";

interface GuaranteeRow {
  need: string;
  howWeFrameIt: string;
  neverSaid: string;
}

const tableData: GuaranteeRow[] = [
  {
    need: "Professional competence",
    howWeFrameIt: "Source-backed credentials and experience only.",
    neverSaid: '"Expert-quality guaranteed."',
  },
  {
    need: "Suitability",
    howWeFrameIt: "You assess fit using the available evidence.",
    neverSaid: '"Best match" / "perfect fit"',
  },
  {
    need: "Work quality",
    howWeFrameIt: "The professional or firm owns service quality under the engagement.",
    neverSaid: '"ZoikoRum guarantees work."',
  },
  {
    need: "Outcome",
    howWeFrameIt: "No prediction of legal, financial, business, technical or creative results.",
    neverSaid: '"Success guaranteed."',
  },
  {
    need: "Timeliness",
    howWeFrameIt: "Contractual and milestone state only.",
    neverSaid: '"Always on time."',
  },
  {
    need: "Compliance",
    howWeFrameIt: "Requires an exact approved source.",
    neverSaid: '"Fully compliant."',
  },
  {
    need: "Fraud / safety",
    howWeFrameIt: "Trust & Safety event signals and processes.",
    neverSaid: '"Fraud-free" / "risk-free"',
  },
  {
    need: "Payment",
    howWeFrameIt: "Program terms and escrow state control.",
    neverSaid: '"Guaranteed payment / refund."',
  },
];

export default function DisclaimerNoGuarantee() {
  return (
    <section
      id="no-guarantee"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — NO GUARANTEE OF OUTCOME
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Trust reduces uncertainty{" "}
            <span className="text-[#0B6657]">— it isn&apos;t a guarantee.</span>
          </h2>
        </div>

        {/* Framing vs. Never Said Table */}
        <div className="w-full bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-200 bg-[#FBF9F3] text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
                <th className="py-3.5 px-6 font-semibold w-[25%]">NEED</th>
                <th className="py-3.5 px-6 font-semibold w-[45%]">HOW WE FRAME IT</th>
                <th className="py-3.5 px-6 font-semibold w-[30%]">NEVER SAID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-[13px]">
              {tableData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-3.5 px-6 font-bold text-[#0D1C27]">
                    {row.need}
                  </td>
                  <td className="py-3.5 px-6 text-[#5A6A78]">
                    {row.howWeFrameIt}
                  </td>
                  <td className="py-3.5 px-6 text-[#C93B3B] font-mono text-xs">
                    {row.neverSaid}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — NO GUARANTEE OF OUTCOME
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Trust reduces uncertainty{" "}
            <span className="text-[#0B6657]">— it isn&apos;t a guarantee.</span>
          </h2>
        </div>

        {/* Stacked Mobile Card */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden divide-y divide-gray-100">
          {tableData.map((row, idx) => (
            <div key={idx} className="p-4 flex flex-col gap-1">
              <span className="text-xs font-bold text-[#0D1C27]">
                {row.need}
              </span>
              <p className="text-[11px] text-[#5A6A78] leading-tight">
                {row.howWeFrameIt}
              </p>
              <span className="text-[10px] text-[#C93B3B] font-mono pt-0.5">
                {row.neverSaid}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
