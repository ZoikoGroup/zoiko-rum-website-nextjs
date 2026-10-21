"use client";

import React from "react";

const RECORD_TIMELINE = [
  {
    timestamp: "[t1]",
    title: "Funding confirmed",
    subtitle: "Milestone 2 · provider reference (safe) · actor: buyer",
    badge: "Source-confirmed",
    badgeStyle: "bg-[#E2F0E8] text-[#0B6657]",
  },
  {
    timestamp: "[t2]",
    title: "Milestone accepted",
    subtitle: "Acceptance authority · version-bound · not a release",
    badge: null,
    badgeStyle: "",
  },
  {
    timestamp: "[t3]",
    title: "Release approved & submitted",
    subtitle: "Approval Workflows → Payments · idempotent command reference",
    badge: null,
    badgeStyle: "",
  },
  {
    timestamp: "[t4]",
    title: "Payout processing",
    subtitle: "Payments & Payouts · provider status",
    badge: "In progress",
    badgeStyle: "bg-[#FEF3C7] text-[#92400E]",
  },
  {
    timestamp: "[t5]",
    title: "Export handoff",
    subtitle:
      "Records & Exports / Audit & Reporting — where supported and permitted.",
    badge: null,
    badgeStyle: "",
  },
] as const;

export default function PaymentProtectionRecords() {
  return (
    <section
      id="records"
      className="relative w-full bg-[#F7F5F0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-6 h-[2px] bg-[#0B6657]" />
              <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
                PAYMENT RECORDS
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] max-w-2xl">
              Important payment events{" "}
              <span className="text-[#0B6657]">remain explainable later.</span>
            </h2>
          </div>

          <div className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-[#0E2430] cursor-pointer group">
            <span>Records & Exports</span>
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </div>
        </div>

        {/* Main Grid: Image (Left) & Timeline (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-center">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm">
            <img
              src="/images/how/9.png"
              alt="Modern conference room representing audit and payment records management"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column: Timeline List */}
          <div className="lg:col-span-7 flex flex-col w-full">
            <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-300/80">
              {RECORD_TIMELINE.map((item, idx) => (
                <div
                  key={idx}
                  className="relative flex items-start justify-between gap-4"
                >
                  {/* Timeline Node Dot & Timestamp Label */}
                  <div className="absolute -left-8 top-0.5 flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-white border-2 border-[#0B6657] flex items-center justify-center z-10 shrink-0" />
                  </div>

                  <div className="flex flex-col pl-2">
                    <span className="text-[10px] font-mono font-bold text-gray-400 mb-1">
                      {item.timestamp}
                    </span>
                    <h3 className="text-sm md:text-base font-bold text-[#0E2430] mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  {item.badge && (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${item.badgeStyle}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
