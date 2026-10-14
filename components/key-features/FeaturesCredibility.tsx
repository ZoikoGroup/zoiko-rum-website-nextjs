"use client";

import React from "react";

const CREDIBILITY_CARDS = [
  {
    title: "Credibility",
    description: "Show verified identity and relevant evidence clearly.",
  },
  {
    title: "Qualified demand",
    description: "Be discovered by buyers searching for your expertise.",
  },
  {
    title: "Clear scope",
    description:
      "Structured proposals, milestones and change history reduce ambiguity.",
  },
  {
    title: "Payment confidence",
    description:
      "Supported payment workflows tied to agreed engagement state.",
  },
  {
    title: "Professional record",
    description:
      "A durable history of completed engagements, where supported.",
  },
  {
    title: "Control",
    description:
      "Choose availability, services, pricing model and opportunities.",
  },
];

export default function FeaturesCredibility() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            For professionals & firms
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          The same system builds your credibility.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-12 max-w-2xl">
          Professionals and firms aren't inventory. These capabilities improve how
          you're found and how you work.
        </p>

        {/* 6 Cards 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CREDIBILITY_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-start"
            >
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
