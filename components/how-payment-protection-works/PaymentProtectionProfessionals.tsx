"use client";

import React from "react";

const PAYMENT_VIEW_ROWS = [
  {
    title: "Milestone 2 funding",
    subtitle: "",
    badge: "Confirmed",
    badgeStyle: "bg-[#E2F0E8] text-[#0B6657]",
  },
  {
    title: "Buyer release",
    subtitle: "Release · payout",
    badge: "Submitted",
    badgeStyle: "bg-[#E2F0E8] text-[#0B6657]",
  },
  {
    title: "Your payout",
    subtitle: "Source: payout provider · [timestamp]",
    badge: "Processing",
    badgeStyle: "bg-[#FEF3C7] text-[#92400E]",
  },
] as const;

export default function PaymentProtectionProfessionals() {
  return (
    <section
      id="professionals"
      className="relative w-full bg-[#F7F5F0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Image with Overlapping Payment View Card */}
        <div className="lg:col-span-6 relative w-full pt-6 pb-12 lg:py-0">
          {/* Main Image Container */}
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm">
            <img
              src="/images/how/8.png"
              alt="Professional viewing payment status and payout timelines on computer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overlapping Payment View Card */}
          <div className="absolute right-0 bottom-0 sm:-right-4 lg:-right-8 translate-y-8 sm:translate-y-12 w-[90%] sm:w-[380px] bg-white rounded-2xl p-6 border border-gray-200/80 shadow-[0_4px_12px_#0000001A] z-10">
            {/* Card Header */}
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
              <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                YOUR PAYMENT VIEW
              </span>
              <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                EXAMPLE
              </span>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-100 text-xs">
              {PAYMENT_VIEW_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="py-3 flex items-center justify-between gap-2"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-[#0E2430]">
                      {row.title}
                    </span>
                    {row.subtitle && (
                      <span className="text-[11px] text-gray-400 mt-0.5">
                        {row.subtitle}
                      </span>
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${row.badgeStyle}`}
                  >
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Heading, Info Boxes, & CTA Buttons */}
        <div className="lg:col-span-6 flex flex-col items-start text-left pt-6 lg:pt-0">
          {/* Subheader */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
              FOR PROFESSIONALS
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-8">
            Know whether payment is funded, released{" "}
            <span className="text-[#0B6657]">or still processing.</span>
          </h2>

          {/* 2 Comparison Cards (You See vs You Never See) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
            {/* You See Card */}
            <div className="bg-[#E2F0E8]/40 rounded-2xl p-6 border border-[#0B6657]/20 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0B6657] uppercase tracking-widest block mb-3">
                  YOU SEE
                </span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Funding, release and payout status relevant to your
                  engagement, with source and currentness — and the right route
                  when something is unresolved.
                </p>
              </div>
            </div>

            {/* You Never See Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-3">
                  YOU NEVER SEE
                </span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Buyer bank, card or payment credentials, or private financial
                  controls.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button className="px-6 py-3.5 rounded-xl bg-[#0E2430] hover:bg-[#1a3644] text-white font-semibold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer">
              Become a Professional
            </button>
            <button className="px-6 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-[#0E2430] border border-gray-200/80 font-semibold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer">
              Payment Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
