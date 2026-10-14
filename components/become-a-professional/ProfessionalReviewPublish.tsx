"use client";

import React from "react";
import Image from "next/image";

const READINESS_ITEMS = [
  {
    label: "✓ Required information",
    status: "Complete",
    statusStyle: "text-[#0B6657] font-semibold",
  },
  {
    label: "• Conditional: UK eligibility",
    status: "Review required",
    statusStyle: "text-[#92400E] font-semibold",
  },
  {
    label: "• Verification",
    status: "1 in review",
    statusStyle: "text-[#92400E] font-semibold",
  },
  {
    label: "• Optional: portfolio link",
    status: "Not added",
    statusStyle: "text-gray-400 font-normal",
  },
] as const;

export default function ProfessionalReviewPublish() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-6xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Review & publish
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Review what buyers may see before you submit.
          </h2>

          <p className="text-gray-600 max-w-xl text-base md:text-lg leading-relaxed">
            See every blocker in one place, read each declaration, and submit
            when everything required is complete.
          </p>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column: Readiness Summary Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between h-full">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-[#0E2430] mb-6">
                Readiness summary
              </h3>

              {/* Status List */}
              <div className="flex flex-col divide-y divide-gray-100 text-xs sm:text-sm mb-8">
                {READINESS_ITEMS.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 flex items-center justify-between"
                  >
                    <span className="text-gray-700 font-medium">
                      {item.label}
                    </span>
                    <span className={item.statusStyle}>{item.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer Footer Note */}
            <p className="text-xs text-gray-500 leading-relaxed pt-4 border-t border-gray-100">
              After submitting you’ll see a timestamp, an application reference
              and what happens next. No review times are promised.
            </p>
          </div>

          {/* Right Column: Section Illustration */}
          <div className="lg:col-span-7 flex items-center justify-center w-full">
            <div className="relative w-full aspect-[6/3] rounded-3xl overflow-hidden shadow-sm">
              <Image
                src="/images/become/5.png"
                alt="Review and publish readiness summary interface with team reviewing submission checks"
                fill
                className="object-cover"
                sizes="(max-w-7xl) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
