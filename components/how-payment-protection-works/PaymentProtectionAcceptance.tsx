"use client";

import React, { useState } from "react";

export default function PaymentProtectionAcceptance() {
  const [isAccepted, setIsAccepted] = useState(false);

  const handleRecordAcceptance = () => {
    setIsAccepted(true);
  };

  const handleReset = () => {
    setIsAccepted(false);
  };

  return (
    <section
      id="acceptance"
      className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-6 h-[2px] bg-[#0B6657]" />
              <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
                ACCEPTANCE AND RELEASE STAY SEPARATE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] max-w-2xl">
              Accepted work and released money{" "}
              <span className="text-[#0B6657]">are different decisions.</span>
              
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-gray-500 max-w-xs lg:text-right leading-relaxed">
            Milestone acceptance can be one release condition, but it is not
            itself a payment release.
          </p>
        </div>

        {/* Two Rails Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mb-8">
          {/* Left Rail: Work rail */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between">
            <div>
              {/* Card Top Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-100">
                <h3 className="text-base font-bold text-[#0E2430]">
                  Work rail
                </h3>
                <span className="text-[10px] font-mono font-semibold tracking-wider text-gray-400 uppercase">
                  MILESTONES
                </span>
              </div>

              {/* Steps Timeline List */}
              <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200">
                {/* Step 1 */}
                <div className="relative flex items-start justify-between">
                  <div className="absolute -left-6 top-0.5 w-6 h-6 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold z-15">
                    ✓
                  </div>
                  <div className="flex flex-col pl-2">
                    <h4 className="text-sm font-bold text-[#0E2430]">
                      Delivery submitted
                    </h4>
                    <span className="text-xs text-gray-500">
                      Professional · submission v2
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657] shrink-0">
                    Submitted
                  </span>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-start pl-2 justify-between">
                  <div
                    className={`absolute -left-6 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold z-15 transition-colors ${
                      isAccepted
                        ? "bg-[#0B6657] text-white"
                        : "bg-white border-2 border-[#0B6657] text-[#0B6657]"
                    }`}
                  >
                    {isAccepted ? "✓" : ""}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-[#0E2430]">
                      Milestone accepted
                    </h4>
                    <span className="text-xs text-gray-500">
                      Acceptance authority
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                      isAccepted
                        ? "bg-[#E2F0E8] text-[#0B6657]"
                        : "bg-[#FEF3C7] text-[#92400E]"
                    }`}
                  >
                    {isAccepted ? "Accepted" : "Pending"}
                  </span>
                </div>

                {/* Step 3 */}
                <div className="relative flex pl-2 items-start justify-between">
                  <div
                    className={`absolute -left-6 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold z-15 transition-colors ${
                      isAccepted
                        ? "bg-[#0B6657] text-white"
                        : "bg-white border border-dashed border-gray-300 text-gray-400"
                    }`}
                  >
                    {isAccepted ? "✓" : ""}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-[#0E2430]">
                      Work complete for this milestone
                    </h4>
                    <span className="text-xs text-gray-500">
                      Milestones
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                      isAccepted
                        ? "bg-[#E2F0E8] text-[#0B6657]"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {isAccepted ? "Complete" : "Not yet"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Rail: Money rail */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between">
            <div>
              {/* Card Top Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-100">
                <h3 className="text-base font-bold text-[#0E2430]">
                  Money rail
                </h3>
                <span className="text-[10px] font-mono font-semibold tracking-wider text-gray-400 uppercase">
                  PAYMENTS / PROVIDER
                </span>
              </div>

              {/* Steps Timeline List */}
              <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200">
                {/* Step 1 */}
                <div className="relative flex items-start justify-between">
                  <div className="absolute -left-6 top-0.5 w-6 h-6 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold z-15">
                    ✓
                  </div>
                  <div className="flex flex-col pl-2">
                    <h4 className="text-sm font-bold text-[#0E2430]">
                      Funding confirmed
                    </h4>
                    <span className="text-xs text-gray-500">
                      Payment provider
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657] shrink-0">
                    Confirmed
                  </span>
                </div>

                {/* Step 2 */}
                <div className="relative flex pl-2 items-start justify-between">
                  <div
                    className={`absolute -left-6 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold z-15 transition-colors ${
                      isAccepted
                        ? "bg-[#0B6657] text-white"
                        : "bg-white border border-dashed border-gray-300 text-gray-400"
                    }`}
                  >
                    {isAccepted ? "✓" : ""}
                  </div>
                  <div className="flex flex-col pl-2">
                    <h4 className="text-sm font-bold text-[#0E2430]">
                      Release approval
                    </h4>
                    <span className="text-xs text-gray-500">
                      Approval Workflows
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                      isAccepted
                        ? "bg-[#E2F0E8] text-[#0B6657]"
                        : "bg-[#FEF3C7] text-[#92400E]"
                    }`}
                  >
                    {isAccepted ? "Approved" : "Required"}
                  </span>
                </div>

                {/* Step 3 */}
                <div className="relative flex pl-2 items-start justify-between">
                  <div className="absolute -left-6 top-0.5 w-6 h-6 rounded-full bg-white border border-dashed border-gray-300 text-gray-400 flex items-center justify-center text-xs font-bold z-15"></div>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-[#0E2430]">
                      Release submitted
                    </h4>
                    <span className="text-xs text-gray-500">
                      Payments
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-500 shrink-0">
                    Not submitted
                  </span>
                </div>

                {/* Step 4 */}
                <div className="relative flex pl-2 items-start justify-between">
                  <div className="absolute -left-6 top-0.5 w-6 h-6 rounded-full bg-white border border-dashed border-gray-300 text-gray-400 flex items-center justify-center text-xs font-bold z-15"></div>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-[#0E2430]">
                      Payout settled
                    </h4>
                    <span className="text-xs text-gray-500">
                      Payments & Payouts
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-500 shrink-0">
                    Not started
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar Footer */}
        <div className="w-full bg-white rounded-2xl p-4 sm:p-6 border border-gray-200/80 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleRecordAcceptance}
              className="px-5 py-3 rounded-xl bg-[#0E2430] hover:bg-[#1a3644] text-white font-semibold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
            >
              Record acceptance (demo)
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-3 rounded-xl bg-white hover:bg-gray-100 text-[#0E2430] border border-gray-200 font-semibold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
            >
              Reset
            </button>
          </div>
          <span className="text-xs sm:text-sm text-gray-600 font-medium">
            Acceptance is one condition — watch the money rail.
          </span>
        </div>
      </div>
    </section>
  );
}
