"use client";

import React from "react";

const FIND_CTA_CARDS = [
  {
    subtitle: "I know what I need",
    description: "Search and compare professional expertise now.",
    style:
      "bg-[#0B6657] text-white border-transparent shadow-md hover:bg-[#095246] transition-colors",
    subtitleStyle: "text-gray-200",
    descriptionStyle: "text-gray-100 font-medium",
  },
  {
    subtitle: "My need is complex",
    description:
      "Share a requirement and invite relevant professionals, privately where supported.",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
  {
    subtitle: "I source across a team",
    description: "Use shared shortlists, roles and engagement visibility.",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
  {
    subtitle: "I govern sourcing at scale",
    description:
      "Apply policy, approvals and portfolio controls across professional services.",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
] as const;

export default function FindCTA() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center text-center">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-16 max-w-4xl">
          Find professional expertise with clearer trust and engagement
          context.
        </h2>

        {/* 4 Action Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left">
          {FIND_CTA_CARDS.map((card, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 flex flex-col justify-start cursor-pointer ${card.style}`}
            >
              <span
                className={`text-xs font-semibold tracking-wide uppercase block mb-4 ${card.subtitleStyle}`}
              >
                {card.subtitle}
              </span>
              <p
                className={`text-sm md:text-base leading-relaxed ${card.descriptionStyle}`}
              >
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
