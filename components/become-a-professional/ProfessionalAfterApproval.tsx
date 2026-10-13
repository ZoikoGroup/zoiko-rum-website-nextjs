"use client";

import React from "react";

const LIFECYCLE_STEPS = [
  {
    step: "1",
    title: "Be discovered",
    description:
      "Buyers find you through your approved services and trust facts.",
  },
  {
    step: "2",
    title: "Demonstrate fit",
    description: "Answer questions with explainable evidence.",
  },
  {
    step: "3",
    title: "Propose",
    description: "Send a versioned proposal and delivery approach.",
  },
  {
    step: "4",
    title: "Contract",
    description: "Accept agreed obligations and sign.",
  },
  {
    step: "5",
    title: "Deliver and get paid",
    description:
      "Deliver against milestones, with payment state where supported.",
  },
  {
    step: "6",
    title: "Build your record",
    description: "Permitted engagement history grows over time.",
  },
] as const;

export default function ProfessionalAfterApproval() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-6xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              After approval
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            From profile to professional engagement, one connected
            lifecycle.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            What working through ZoikoRum looks like once your profile is
            published.
          </p>
        </div>

        {/* 6-Step Connected Grid */}
        <div className="w-full bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200/80">
          {LIFECYCLE_STEPS.map((item, idx) => (
            <div
              key={idx}
              className={`p-8 flex flex-col items-start text-left justify-between ${
                idx >= 3 ? "border-t border-gray-200/80" : ""
              }`}
            >
              <div>
                <span className="text-xs font-semibold text-gray-400 block mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-[#0E2430] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
