"use client";

import React from "react";

interface ChangeScenario {
  title: string;
  description: string;
}

const scenarios: ChangeScenario[] = [
  {
    title: "Scope changes",
    description:
      "A new version or change order, showing what changed before approval.",
  },
  {
    title: "A milestone needs revision",
    description:
      "Request changes with a reason; the previous state is preserved.",
  },
  {
    title: "Pause or cancel",
    description:
      "See the terms, work completed and payment implications before confirming.",
  },
  {
    title: "An issue or dispute",
    description:
      "Evidence and timeline are preserved; the process and current payment state are explained.",
  },
  {
    title: "No eligible match",
    description:
      "See which constraint caused it and broaden your search, without silently relaxing required eligibility.",
  },
  {
    title: "Cross-border restriction",
    description:
      "The service or jurisdiction limit is explained, with supported alternatives.",
  },
];

export default function NonLinearChanges() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#0B6657] font-semibold text-xs sm:text-sm tracking-wide">
              — When the plan changes
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0D1C27] mb-3 leading-[1.15]">
            Real engagements aren&apos;t perfectly linear.
          </h2>

          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed">
            Change is controlled, consequences are shown before you confirm,
            and every blocked state offers a safe next step.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {scenarios.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F8F9F7] rounded-2xl p-6 sm:p-7 border border-gray-200/60 hover:border-gray-300 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#0D1C27] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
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
