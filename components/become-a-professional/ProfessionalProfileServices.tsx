"use client";

import React from "react";
import Image from "next/image";

const PRIVACY_LEGEND = [
  {
    badge: "Public",
    badgeStyle: "bg-[#E2F0E8] text-[#0B6657]",
    description:
      "Headline, summary, category, capability tags, languages, location at approved detail, work mode, services.",
  },
  {
    badge: "Private",
    badgeStyle: "bg-gray-200/80 text-gray-700",
    description:
      "Email, legal name unless chosen as display name, preferences, declarations, evidence files.",
  },
  {
    badge: "Verified status",
    badgeStyle: "bg-[#E0F2FE] text-[#0369A1]",
    description:
      "Only the result of a completed check, never the document behind it.",
  },
] as const;

export default function ProfessionalProfileServices() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Heading & Privacy Explanations */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Profile & services
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Show buyers what you do, clearly and credibly.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
            Every field is marked Public or Private while you edit, and you can
            preview your profile exactly as buyers will see it.
          </p>

          {/* Privacy Level Breakdown List */}
          <div className="flex flex-col gap-6 w-full max-w-xl">
            {PRIVACY_LEGEND.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
              >
                <span
                  className={`inline-flex items-center justify-center px-3 py-1 rounded-md text-xs font-bold shrink-0 self-start ${item.badgeStyle}`}
                >
                  {item.badge}
                </span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Buyer View Preview Mockup */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <div className="w-full bg-[#f8f9f6] rounded-3xl border border-gray-200/80 shadow-md overflow-hidden flex flex-col text-left">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between px-6 py-3.5 border-b border-gray-200/80 bg-gray-100/50 text-xs">
              <span className="font-semibold text-gray-600">
                Buyer view preview
              </span>
              <span className="text-gray-400 font-medium">
                Desktop · Mobile
              </span>
            </div>

            {/* Profile Body */}
            <div className="p-6 md:p-8 flex flex-col space-y-6 bg-white">
              {/* Profile Header */}
              <div className="flex items-center space-x-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-gray-200 shadow-sm">
                  <Image
                    src="/images/become/3.png"
                    alt="Priya Raman"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <h3 className="text-lg md:text-xl font-bold text-[#0E2430]">
                    Priya Raman
                  </h3>
                  <p className="text-xs md:text-sm text-gray-500">
                    Financial modeling for early-stage companies · Austin, TX ·
                    Remote
                  </p>
                </div>
              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E2F0E8] text-[#0B6657]">
                  Identity verified
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#92400E]">
                  CPA licence · in review
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  Available from 3 Nov
                </span>
              </div>

              {/* Service 1 */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-col items-start">
                  <h4 className="font-bold text-sm md:text-base text-[#0E2430]">
                    Seed-stage financial modeling
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Finance & Accounting · US, Canada · Project
                  </p>
                </div>
                <span className="text-xs font-medium text-gray-500 shrink-0">
                  Starting at [amount]
                </span>
              </div>

              {/* Service 2 */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-col items-start">
                  <h4 className="font-bold text-sm md:text-base text-[#0E2430]">
                    Fundraising data room setup
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Finance & Accounting · US · Advisory
                  </p>
                </div>
                <span className="text-xs font-medium text-gray-500 shrink-0">
                  Contact for quote
                </span>
              </div>
            </div>

            {/* Publication Blocker Alert Footer */}
            <div className="bg-[#FEFCE8] p-6 border-t border-amber-200/60 flex flex-col items-start text-left">
              <span className="text-xs font-bold text-[#92400E] mb-1">
                Publication blocker
              </span>
              <p className="text-xs text-[#78350F] leading-relaxed">
                Your CPA licence is still in review. "Seed-stage financial
                modeling" can publish now; anything that relies on the licence
                waits for the result.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
