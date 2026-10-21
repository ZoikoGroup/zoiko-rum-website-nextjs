"use client";

import React from "react";

export default function PaymentProtectionMeaning() {
  return (
    <section
      id="meaning"
      className="relative w-full bg-[#F7F5F0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Headline & Description */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Sub-header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
              WHAT "PAYMENT PROTECTION" MEANS
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-6">
            Payment protection{" "}
            <span className="text-[#0B6657]">stays connected to the work.</span>
            
          </h2>

          {/* Body Text */}
          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal mb-8 max-w-xl">
            A professional-services engagement can involve more than a payment
            transaction. Funding may be linked to defined milestones, release
            can depend on delivery, acceptance or approval, and holds, disputes,
            refunds and professional payout can create separate financial
            states. ZoikoRum keeps those states understandable without
            collapsing them into one unexplained "paid" or "protected"
            badge.
          </p>

          {/* Fine Print Note */}
          <p className="text-xs text-gray-500 leading-relaxed max-w-xl">
            Payment protection features, provider role, funding methods, fees,
            timing, settlement and refund behavior can vary by market, program,
            currency and engagement configuration.
          </p>
        </div>

        {/* Right Column: Interactive UI Status Card & Image */}
        <div className="lg:col-span-6 flex flex-col gap-6 w-full">
          {/* Top Status Badges Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-sm flex flex-col items-start gap-4">
            {/* Unexplained Badge Line */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-[#EFECE5] text-gray-700 font-bold text-sm sm:text-base flex items-center space-x-1.5 select-none line-through">
                <span>Protected</span>
                <span>✓</span>
              </div>
              <span className="text-xs sm:text-sm text-gray-500 font-medium">
                One unexplained badge — never used.
              </span>
            </div>

            {/* Granular Explicit Status Badges */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657]">
                Funding confirmed
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#92400E]">
                Acceptance pending
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200/80">
                Release not eligible
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200/80">
                Payout not started
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657]">
                No active hold
              </span>
            </div>
          </div>

          {/* Bottom Context Image */}
          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-sm">
            <img
              src="/images/how/2.png"
              alt="Professional working on laptop representing connected payment states and milestones"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
