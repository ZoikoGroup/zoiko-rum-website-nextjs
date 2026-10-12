"use client";

import React from "react";
import Image from "next/image";

const REQUIREMENT_CARDS = [
  {
    title: "Why this status?",
    description:
      "[Firm B] has met 3 of 4 applicable checks. A reviewer must assess the submitted conflict declaration before this firm can proceed.",
    footnote:
      "Missing or unreviewed data is shown as review required, never as a negative status. Being discoverable doesn’t mean eligible for every engagement.",
  },
  {
    title: "Context changed? Checks re-run.",
    description:
      "A new jurisdiction, program or requirement version marks earlier eligibility as stale until it’s re-evaluated. No universal readiness or compliance score is produced.",
    footnote: "",
  },
] as const;

export default function RequirementsEligibility() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              Requirements & eligibility
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Make engagement requirements explicit before they become surprises.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Requirements are buyer-defined and configured. ZoikoRum shows their
            source, status and basis, and never infers a pass or fail from
            missing data.
          </p>
        </div>

        {/* Content Grid: Image + Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Column: Image */}
          <div className="lg:col-span-6 w-full">
            <Image
              src="/images/government/3.png"
              alt="Make engagement requirements explicit interface illustration showing checklists, review status, and verified seals"
              width={800}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Right Column: Cards */}
          <div className="lg:col-span-6 flex flex-col gap-6 w-full">
            {REQUIREMENT_CARDS.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-gray-200/80 shadow-sm flex flex-col items-start text-left"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#0E2430] mb-3">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  {card.description}
                </p>
                {card.footnote && (
                  <p className="text-xs text-gray-500 leading-relaxed pt-4 border-t border-gray-100">
                    {card.footnote}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
