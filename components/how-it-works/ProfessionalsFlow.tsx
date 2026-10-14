"use client";

import React from "react";

interface BenefitCard {
  title: string;
  description: string;
}

const benefits: BenefitCard[] = [
  {
    title: "Credibility",
    description:
      "Verified identity and evidence, never reduced to a single score.",
  },
  {
    title: "Qualified demand",
    description: "Be found by buyers searching for your expertise.",
  },
  {
    title: "Clear scope",
    description: "Structured proposals, milestones and change control.",
  },
  {
    title: "Payment confidence",
    description: "Supported workflows tied to agreed engagement state.",
  },
  {
    title: "Professional record",
    description:
      "A durable history of completed engagements, where permitted.",
  },
  {
    title: "Control",
    description:
      "Choose availability, services, commercial model and opportunities.",
  },
];

export default function ProfessionalsFlow() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/60">
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#0B6657] font-semibold text-xs sm:text-sm tracking-wide">
              — For professionals &amp; firms
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0D1C27] mb-3 leading-[1.15]">
            The same flow, from the other side.
          </h2>

          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed">
            No promised lead volume or earnings. Any verification requirements
            or fees are disclosed before you commit.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {benefits.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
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
