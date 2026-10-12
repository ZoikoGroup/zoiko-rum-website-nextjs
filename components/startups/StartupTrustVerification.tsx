"use client";

import React from "react";
import { Check, AlertCircle } from "lucide-react";

export default function StartupTrustVerification() {
  return (
    <section className="relative w-full bg-white text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
            Find, compare & understand trust
          </span>
        </div>

        {/* Heading & Lede */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-3">
            Know what was actually checked.
          </h2>
          <p className="text-[#56636B] text-base md:text-lg leading-relaxed font-normal">
            ZoikoRum shows explicit verification and eligibility facts rather than asking you to trust an unexplained badge. You compare, you choose.
          </p>
        </div>

        {/* Split Grid: Candidate Profile vs Verification Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Card: Candidate Match Card */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-gray-200/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              {/* Profile Header */}
              <div className="flex items-center justify-between pb-5 border-b border-gray-100 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-[#DFF2E8] text-[#0A5E50] font-bold text-base flex items-center justify-center shrink-0">
                    PR
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#10212B] leading-tight">
                      Priya Raman
                    </h3>
                    <p className="text-xs sm:text-sm text-[#56636B] mt-0.5">
                      Finance & accounting advisor · Remote · US
                    </p>
                  </div>
                </div>
                <span className="text-xs text-[#56636B] border border-gray-200 rounded-full px-3 py-1 bg-[#F7F8F5]">
                  Example profile
                </span>
              </div>

              {/* Match Factors Container */}
              <div className="rounded-2xl bg-[#F3F4F0] p-5 mb-5">
                <h4 className="text-sm font-bold text-[#10212B] mb-3">
                  Why this match?
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-2.5 text-xs sm:text-sm text-[#10212B]">
                    <Check className="w-4 h-4 text-[#0B6657] shrink-0" />
                    <span>Lists financial modeling and fundraising support as services</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs sm:text-sm text-[#10212B]">
                    <Check className="w-4 h-4 text-[#0B6657] shrink-0" />
                    <span>Serves US clients remotely</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs sm:text-sm text-[#10212B]">
                    <Check className="w-4 h-4 text-[#0B6657] shrink-0" />
                    <span>Availability overlaps your target start</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#10212B] pt-1">
                    <AlertCircle className="w-4 h-4 text-[#D97706] mt-0.5 shrink-0" />
                    <span className="leading-snug">
                      Not evaluated: fee fit (no rate shared) and outcomes of past engagements
                    </span>
                  </li>
                </ul>
              </div>

              {/* No Fit Score Reassurance */}
              <p className="text-xs text-[#56636B] leading-relaxed mb-6 font-normal">
                No fit score. AI organizes and explains results; it never silently selects or rejects a professional.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                className="px-6 py-2.5 rounded-full bg-[#10212B] text-white text-xs sm:text-sm font-semibold hover:bg-black transition-colors"
              >
                Open profile
              </button>
              <button
                type="button"
                className="px-6 py-2.5 rounded-full border border-gray-300 text-[#10212B] text-xs sm:text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                Add to compare
              </button>
            </div>
          </div>

          {/* Right Card: Verification Detail Card */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-gray-200/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-2">
                <h3 className="text-base sm:text-lg font-bold text-[#10212B]">
                  Verification detail
                </h3>
                <span className="text-xs text-[#56636B]">
                  As of 6 Oct 2026
                </span>
              </div>

              {/* Verification Table Rows */}
              <div className="divide-y divide-gray-100">
                {/* Identity */}
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 text-xs sm:text-[13px]">
                  <span className="sm:w-36 text-[#56636B] font-medium shrink-0">
                    Identity
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#DFF2E8] text-[#0A5E50]">
                      Verified
                    </span>
                    <span className="text-[#56636B]">
                      Checked 12 Aug 2026 · [Verification provider]
                    </span>
                  </div>
                </div>

                {/* Professional credential */}
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 text-xs sm:text-[13px]">
                  <span className="sm:w-36 text-[#56636B] font-medium shrink-0">
                    Professional credential
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#DFF2E8] text-[#0A5E50]">
                      Verified
                    </span>
                    <span className="text-[#56636B]">
                      CPA licence, California · active status
                    </span>
                  </div>
                </div>

                {/* Jurisdiction */}
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 text-xs sm:text-[13px]">
                  <span className="sm:w-36 text-[#56636B] font-medium shrink-0">
                    Jurisdiction
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#DFF2E8] text-[#0A5E50]">
                      Eligible
                    </span>
                    <span className="text-[#56636B]">
                      United States engagements
                    </span>
                  </div>
                </div>

                {/* Insurance */}
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 text-xs sm:text-[13px]">
                  <span className="sm:w-36 text-[#56636B] font-medium shrink-0">
                    Insurance
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EDEFEE] text-[#3B4850]">
                      Not provided
                    </span>
                    <span className="text-[#56636B]">
                      Request it in the proposal if needed
                    </span>
                  </div>
                </div>

                {/* Platform history */}
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-4 text-xs sm:text-[13px]">
                  <span className="sm:w-36 text-[#56636B] font-medium shrink-0">
                    Platform history
                  </span>
                  <span className="text-[#10212B] leading-relaxed">
                    4 completed engagements · history complements verification, it doesn’t replace it
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Info Box */}
            <div className="p-4 rounded-xl bg-[#F7F8F5] border border-gray-100 mt-5">
              <strong className="block text-xs font-bold text-[#56636B] mb-1">
                No results for a narrow search?
              </strong>
              <p className="text-xs text-[#56636B] leading-relaxed">
                Broaden geography or category, browse the category, or post a requirement so relevant professionals can respond.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
