"use client";

import React from "react";

const TRUST_CHECK_ROWS = [
  {
    label: "Identity",
    status: "Verified",
    detail: "Checked 12 Aug 2026",
    isVerified: true,
  },
  {
    label: "CPA licence",
    status: "Verified",
    detail: "California · active · renews Jun 2027",
    isVerified: true,
  },
  {
    label: "Eligibility",
    status: null,
    detail: "US engagements: eligible · Canada: not evaluated",
    isVerified: false,
  },
  {
    label: "Insurance",
    status: null,
    detail: "Not provided",
    isVerified: false,
  },
  {
    label: "Self-declared",
    status: null,
    detail: "10+ years in SaaS finance · English, Hindi",
    isVerified: false,
    italic: true,
  },
  {
    label: "Commercial",
    status: null,
    detail: "From USD [amount] per project · availability from 3 Nov",
    isVerified: false,
  },
] as const;

export default function FindQuickViewTrustDetail() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Heading & Description */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Quick view & trust detail
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-6">
            Know what was actually checked.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal mb-8 max-w-xl">
            Open a profile without losing your search. Each trust fact shows
            what was checked and when. Anything the professional told us is
            labeled as theirs.
          </p>

          {/* Badge Explanation Legend */}
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657]">
              <span>✓</span>
              <span>Verified</span>
            </span>
            <span className="text-xs sm:text-sm text-gray-600">
              Checked by Trust & Verification, with date and scope.
            </span>
          </div>
        </div>

        {/* Right Column: Quick View Card Mockup */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <div className="w-full bg-white rounded-3xl border border-gray-200/80 shadow-md overflow-hidden flex flex-col text-left">
            {/* Card Header */}
            <div className="p-6 border-b border-gray-100 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-[#E2F0E8] text-[#0B6657] font-bold text-sm flex items-center justify-center shrink-0">
                PR
              </div>
              <div className="flex flex-col items-start">
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-bold text-[#0E2430]">
                    Priya Raman
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-600 uppercase tracking-wider">
                    Professional
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Austin, US · Remote · Serves US, Canada
                </p>
              </div>
            </div>

            {/* Check Details Table / List */}
            <div className="divide-y divide-gray-100 text-xs sm:text-sm">
              {TRUST_CHECK_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="py-4 px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="font-bold text-[#0E2430] w-1/3 shrink-0">
                    {row.label}
                  </span>

                  <div className="flex flex-wrap items-center gap-2 w-2/3">
                    {row.isVerified && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E2F0E8] text-[#0B6657] shrink-0">
                        <span>✓</span>
                        <span>{row.status}</span>
                      </span>
                    )}
                    <span
                      className={`text-gray-600 ${"italic" in row && row.italic ? "italic text-gray-500" : ""}`}
                    >
                      {row.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
