"use client";

import React from "react";

const FEE_ANATOMY_ROWS = [
  {
    label: "Fee name",
    description: "User-understandable label from the source",
    value: "[Approved label]",
  },
  {
    label: "Who pays",
    description: "Only as the source defines — never inferred",
    value: "[Buyer / professional]",
  },
  {
    label: "Basis",
    description: "Flat, percentage or tier only if approved for display",
    value: "[Basis]",
  },
  {
    label: "Amount / rate",
    description: "Exact currency and decimals, estimate or final",
    value: "[Value] · Estimate",
  },
  {
    label: "When charged",
    description: "Tied to a lifecycle stage",
    value: "[Funding / release]",
  },
  {
    label: "Taxes",
    description: "Approved source result only; no tax advice",
    value: "[If applicable]",
  },
  {
    label: "Refundability",
    description: "Only if terms define it — never assumed",
    value: "[Per terms]",
  },
  {
    label: "Provider vs ZoikoRum",
    description: "Distinguished where source data allows",
    value: "[Split]",
  },
  {
    label: "Last updated",
    description: "A stale preview can’t authorize an action",
    value: "[Version]",
  },
] as const;

export default function PaymentProtectionFees() {
  return (
    <section
      id="fees"
      className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="w-full mb-16">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
              FEES & BILLING CLARITY
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] max-w-3xl">
            Costs should be visible{" "}
            <span className="text-[#0B6657]">
              before they become surprises.
            </span>
            
          </h2>
        </div>

        {/* Main Split Grid: Fee Anatomy Table & Right Column (Image + Evidence Boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full items-start">
          {/* Left Column: Fee Anatomy Table Card */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm">
            {/* Table Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-200">
              <h3 className="text-sm font-bold text-[#0E2430]">
                Fee anatomy
              </h3>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FEF3C7] text-[#92400E] tracking-wider uppercase">
                AUTHORITATIVE VALUES ONLY
              </span>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-200/60 text-xs sm:text-sm">
              {FEE_ANATOMY_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-[#0E2430]">
                      {row.label}
                    </span>
                    <span className="text-xs text-gray-500">
                      {row.description}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-gray-700 bg-white px-2.5 py-1 rounded-lg border border-gray-200/80 shrink-0">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Image and Formal Evidence Callouts */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Top Image */}
            <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden shadow-sm">
              <img
                src="/images/how/7.png"
                alt="Workspace with laptop and billing notes representing fee transparency"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Formal Evidence Section Heading */}
            <div className="flex items-center space-x-2 pt-2">
              <span className="w-4 h-[2px] bg-[#92400E]" />
              <span className="text-[11px] font-mono font-semibold tracking-widest text-[#92400E] uppercase">
                NEVER PUBLISHED WITHOUT FORMAL EVIDENCE
              </span>
            </div>

            {/* 3 Evidence Callout Boxes */}
            <div className="flex flex-col space-y-3">
              <div className="bg-[#FBF7F1] border border-amber-200/60 rounded-2xl p-4 text-xs sm:text-sm text-[#92400E] leading-relaxed">
                <strong className="text-[#0E2430]">“Escrow”</strong> Only where
                the custody structure is approved for that market and
                route.
              </div>

              <div className="bg-[#FBF7F1] border border-amber-200/60 rounded-2xl p-4 text-xs sm:text-sm text-[#92400E] leading-relaxed">
                <strong className="text-[#0E2430]">
                  “Guaranteed” / “insured”
                </strong>{" "}
                Not without explicit, current, scoped evidence and
                qualifiers.
              </div>

              <div className="bg-[#FBF7F1] border border-amber-200/60 rounded-2xl p-4 text-xs sm:text-sm text-[#92400E] leading-relaxed">
                <strong className="text-[#0E2430]">Payout timing</strong> Only
                source-approved timing with conditions.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
