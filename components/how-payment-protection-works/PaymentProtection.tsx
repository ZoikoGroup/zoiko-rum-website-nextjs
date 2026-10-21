"use client";

import React from "react";

const MILESTONE_ROWS = [
  {
    icon: (
      <div className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
        ✓
      </div>
    ),
    label: "Funding",
    badge: "Confirmed",
    badgeStyle: "bg-[#E2F0E8] text-[#0B6657]",
  },
  {
    icon: (
      <div className="w-5 h-5 rounded-full border-2 border-[#0B6657] shrink-0" />
    ),
    label: "Delivery",
    badge: "In progress",
    badgeStyle: "bg-gray-100 text-gray-600",
  },
  {
    icon: (
      <div className="w-5 h-5 rounded-full border border-dashed border-gray-300 shrink-0" />
    ),
    label: "Acceptance",
    badge: "Pending",
    badgeStyle: "bg-[#FEF3C7] text-[#92400E]",
  },
  {
    icon: (
      <div className="w-5 h-5 rounded-full border border-dashed border-gray-300 shrink-0" />
    ),
    label: "Release",
    badge: "Not eligible",
    badgeStyle: "bg-gray-100 text-gray-500",
  },
  {
    icon: (
      <div className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
        ✓
      </div>
    ),
    label: "Dispute / hold",
    badge: "None active",
    badgeStyle: "bg-[#E2F0E8] text-[#0B6657]",
  },
  {
    icon: (
      <div className="w-5 h-5 rounded-full border border-dashed border-gray-300 shrink-0" />
    ),
    label: "Fees",
    badge: "Estimate · [authoritative value]",
    badgeStyle: "bg-gray-50 text-gray-600 border border-gray-200",
  },
] as const;

export default function PaymentProtection() {
  return (
    <section className="relative w-full bg-[#F7F5F0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Heading & Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Tagline Badge */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
              PAYMENT PROTECTION
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-6">
            Know where the money stands —{" "}
            <span className="text-[#0B6657]">and what must happen next.</span>
          </h2>

          {/* Body Paragraph */}
          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal mb-8 max-w-xl">
            ZoikoRum connects supported funding, milestone, approval, release,
            hold, refund and payout states to the engagement they govern — so
            buyers and professionals can see what is confirmed, what is pending
            and which action comes next.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button className="px-6 py-3.5 rounded-xl bg-[#0B6657] hover:bg-[#095246] text-white font-semibold text-sm transition-colors flex items-center space-x-2 shadow-sm">
              <span>Post a Requirement</span>
              <span>→</span>
            </button>
            <button className="px-6 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-[#0E2430] border border-gray-200/80 font-semibold text-sm transition-colors shadow-sm">
              Explore Enterprise
            </button>
          </div>

          {/* Footer Disclaimer */}
          <p className="text-xs text-gray-500 leading-relaxed max-w-xl pt-6 border-t border-gray-300/60">
            Exact protection, provider role, fees, timing and availability vary
            by market/program and engagement configuration.
          </p>
        </div>

        {/* Right Column: Image with Overlapping Absolute Card */}
        <div className="lg:col-span-6 relative w-full pt-10 pb-6 lg:py-0">
          {/* Main Image Container */}
          <div className="relative w-full aspect-[3/3] rounded-3xl overflow-hidden shadow-sm ml-auto">
            <img
              src="/images/how/1.png"
              alt="Payment protection milestone summary and engagement status preview"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overlapping Milestone Card Positioned Outside-Left to Mid-Image */}
          <div className="absolute left-0 bottom-0 sm:-left-6 lg:-left-12 translate-y-6 sm:translate-y-8 w-[90%] sm:w-[380px] md:w-[420px] bg-white rounded-2xl p-6 border border-gray-200/80 shadow-[0_4px_12px_#0000001A] z-10">
            {/* Card Header */}
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm md:text-base font-bold text-[#0E2430]">
                Milestone 2 · payment summary
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FEF3C7] text-[#92400E] tracking-wider uppercase">
                ILLUSTRATIVE
              </span>
            </div>

            <p className="text-[11px] text-gray-400 mb-4">
              Example engagement · synthetic labels
            </p>

            {/* Status Rows */}
            <div className="divide-y divide-gray-100 text-xs">
              {MILESTONE_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center space-x-3">
                    {row.icon}
                    <span className="font-semibold text-[#0E2430]">
                      {row.label}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${row.badgeStyle}`}
                  >
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>

            {/* Source Footer */}
            <p className="text-[10px] text-gray-400 font-mono mt-4 pt-3 border-t border-gray-100">
              Source: payment provider · evaluated [timestamp]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
