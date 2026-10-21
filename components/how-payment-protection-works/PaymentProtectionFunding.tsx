"use client";

import React, { useState } from "react";

const FUNDING_TABS = [
  { id: "attempt", label: "Attempt submitted" },
  { id: "confirmed", label: "Confirmed" },
  { id: "unavailable", label: "Source unavailable" },
  { id: "partial", label: "Partial" },
] as const;

const FUNDING_DETAILS = {
  attempt: {
    statusBadge: "Processing",
    statusStyle: "bg-[#FEF3C7] text-[#92400E]",
    appliesTo: "Milestone 2 · SOW v4",
    amount: "[Authoritative amount] [currency]",
    source: "Provider callback pending",
    currentness: "Awaiting provider · not yet confirmed",
    nextAction: "None — wait for the source",
    note: "A funding attempt or redirect is not confirmed funding. The state stays Processing until the authoritative source confirms it.",
  },
  confirmed: {
    statusBadge: "Confirmed",
    statusStyle: "bg-[#E2F0E8] text-[#0B6657]",
    appliesTo: "Milestone 2 · SOW v4",
    amount: "$12,500 USD",
    source: "Authoritative payment gateway",
    currentness: "Verified · confirmed at 14:32 UTC",
    nextAction: "Ready for work delivery & acceptance",
    note: "Funding is confirmed and locked in escrow by the authoritative payment gateway.",
  },
  unavailable: {
    statusBadge: "Unknown",
    statusStyle: "bg-gray-100 text-gray-600",
    appliesTo: "Milestone 2 · SOW v4",
    amount: "[Unknown]",
    source: "Gateway unreachable",
    currentness: "Status unverified · retrying connection",
    nextAction: "Check network or contact support",
    note: "The payment source is currently unavailable. No assumptions are made until communication is re-established.",
  },
  partial: {
    statusBadge: "Partial",
    statusStyle: "bg-[#FEF3C7] text-[#92400E]",
    appliesTo: "Milestone 2 · SOW v4",
    amount: "$5,000 of $12,500 USD",
    source: "Multi-tranche gateway",
    currentness: "First tranche confirmed · second pending",
    nextAction: "Await remaining tranche confirmation",
    note: "Partial funding is recorded. Full milestone execution requires complete tranche confirmation.",
  },
};

export default function PaymentProtectionFunding() {
  const [activeTab, setActiveTab] = useState<
    "attempt" | "confirmed" | "unavailable" | "partial"
  >("attempt");
  const details = FUNDING_DETAILS[activeTab];

  return (
    <section
      id="funding"
      className="relative w-full bg-[#F7F5F0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Image */}
        <div className="lg:col-span-5 relative w-full aspect-[2/3] rounded-3xl overflow-hidden shadow-sm">
          <img
            src="/images/how/4.png"
            alt="Professional working on laptop representing payment funding verification states"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Column: Heading & Interactive Funding Card */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Section Sub-header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
              FUNDING IS A STATE, NOT A PROMISE
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            See whether required funding is{" "}
            <span className="text-[#0B6657]">actually confirmed.</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal mb-8">
            A payment attempt or redirect is not treated as confirmed funding
            until the authoritative payment source says so. Try each
            state:
          </p>

          {/* Interactive State Tabs */}
          <div className="w-full bg-[#EFECE5] rounded-2xl p-2 border border-gray-200/80 shadow-sm mb-6 flex flex-wrap items-center gap-2">
            {FUNDING_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0E2430] text-white shadow-sm"
                      : "bg-transparent text-gray-600 hover:text-[#0E2430] hover:bg-gray-100/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Funding Status Detail Card */}
          <div className="w-full bg-white rounded-2xl p-6 md:p-8 border border-gray-200/80 shadow-sm flex flex-col">
            {/* Card Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-[#0E2430]">
                Funding · Milestone 2
              </h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${details.statusStyle}`}
              >
                {details.statusBadge}
              </span>
            </div>

            {/* Details Rows */}
            <div className="divide-y divide-gray-100 text-xs sm:text-sm mb-6">
              <div className="py-3 flex items-center justify-between">
                <span className="text-gray-500 font-medium">
                  Applies to
                </span>
                <span className="font-bold text-[#0E2430]">
                  {details.appliesTo}
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-gray-500 font-medium">
                  Amount
                </span>
                <span className="font-bold text-[#0E2430] font-mono">
                  {details.amount}
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-gray-500 font-medium">
                  Source
                </span>
                <span className="font-semibold text-[#0E2430]">
                  {details.source}
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-gray-500 font-medium">
                  Currentness
                </span>
                <span className="font-semibold text-[#0E2430]">
                  {details.currentness}
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-gray-500 font-medium">
                  Next action
                </span>
                <span className="font-semibold text-[#0E2430]">
                  {details.nextAction}
                </span>
              </div>
            </div>

            {/* Callout Box Note */}
            <div className="bg-[#FEF3C7]/40 border border-amber-200/60 rounded-xl p-4 text-xs sm:text-sm text-[#92400E] leading-relaxed">
              {details.note}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
