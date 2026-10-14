"use client";

import React from "react";

const VERIFICATION_ROWS = [
  {
    check: "Identity",
    whenAsked: "Always",
    whatBuyersSee: '"Identity verified" once complete',
  },
  {
    check: "Credential",
    whenAsked: "Where a service relies on one",
    whatBuyersSee: "The specific credential's status",
  },
  {
    check: "Professional standing",
    whenAsked: "Licensed or registered services",
    whatBuyersSee: "Standing, where current",
  },
  {
    check: "Insurance",
    whenAsked: "Only where the service or program requires it",
    whatBuyersSee: "Insurance status",
  },
  {
    check: "Firm identity & authority",
    whenAsked: "Firm applications",
    whatBuyersSee: "Firm verification result",
  },
  {
    check: "Renewal",
    whenAsked: "Time-sensitive evidence",
    whatBuyersSee: "Current, renewal due or expired",
  },
] as const;

export default function ProfessionalVerificationEligibility() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#63D6A6] uppercase">
              Verification & eligibility
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-white mb-4">
            Trust should be specific and explainable.
          </h2>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Each check is its own item with a reason, a status and a next
            action. Your public profile shows only the result, never your
            documents.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Verification Table */}
          <div className="lg:col-span-7 bg-white text-[#0E2430] rounded-3xl shadow-sm overflow-hidden border border-gray-200/80">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-gray-200 text-xs sm:text-sm font-bold text-[#0E2430]">
                    <th className="py-5 px-6 w-1/3">Check</th>
                    <th className="py-5 px-6 w-1/3">
                      When it’s asked
                    </th>
                    <th className="py-5 px-6 w-1/3">
                      What buyers see
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                  {VERIFICATION_ROWS.map((row, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-4.5 px-6 font-bold text-[#0E2430]">
                        {row.check}
                      </td>
                      <td className="py-4.5 px-6 text-gray-600">
                        {row.whenAsked}
                      </td>
                      <td className="py-4.5 px-6 text-gray-600">
                        {row.whatBuyersSee}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer Note */}
            <div className="py-4 px-6 bg-gray-50/80 border-t border-gray-200/60 text-[11px] text-gray-500">
              Statuses are set only by Trust & Verification. Statuses: Not
              provided · Submitted · In review · Verified · Needs update ·
              Expired.
            </div>
          </div>

          {/* Right Column: Status Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6 w-full">
            {/* Tax Advisory Status Card */}
            <div className="bg-white text-[#0E2430] rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200/80 flex flex-col items-start">
              <div className="flex items-center justify-between w-full mb-3">
                <h3 className="font-bold text-base md:text-lg text-[#0E2430]">
                  Tax advisory · United Kingdom
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#92400E] shrink-0">
                  Review required
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
                <div>
                  <span className="font-bold text-[#0E2430] block mb-1">
                    Why this status?
                  </span>
                  <p>
                    This service is credential-sensitive in the selected market.
                    Your US licence has been submitted, but UK practice
                    eligibility hasn’t been confirmed.
                  </p>
                </div>
                <p className="text-gray-500">
                  You can save this service as a draft. It can’t be published
                  for the UK until eligibility is confirmed.
                </p>
              </div>
            </div>

            {/* Working Across Borders Card */}
            <div className="bg-transparent text-white rounded-3xl p-6 md:p-8 shadow-sm border border-[#FFFFFF33] flex flex-col items-start">
              <h3 className="font-bold text-base md:text-lg text-white mb-2">
                Working across borders
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Contract, data handling, currency and local constraints appear
                when they matter. Being eligible in one market doesn’t carry to
                another.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
