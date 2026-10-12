"use client";

import React from "react";

const CTA_CARDS = [
  {
    subtitle: "I need expertise",
    title: "Find the specialist your team needs.",
    description: "And keep the engagement clear after the match.",
    style: "bg-[#0B6657] text-white border-transparent shadow-md",
    subtitleStyle: "text-gray-200",
    descriptionStyle: "text-gray-200",
  },
  {
    subtitle: "I have a defined need",
    title: "Turn the outcome into a structured requirement.",
    description: "One shared starting point your team can work from.",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
  {
    subtitle: "We manage external services across teams",
    title: "Apply organization-wide controls.",
    description:
      "Policy, approval, identity and portfolio controls across the organization.",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
] as const;

export default function TeamCTA() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center text-center">
        {/* Main Section Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-16 max-w-3xl">
          Find the specialist your team needs. Keep the engagement clear.
        </h2>

        {/* 3 Call-To-Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          {CTA_CARDS.map((card, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 md:p-10 flex flex-col justify-between cursor-pointer ${card.style}`}
            >
              <div>
                <span
                  className={`text-xs font-semibold tracking-wide uppercase block mb-4 ${card.subtitleStyle}`}
                >
                  {card.subtitle}
                </span>
                <h3 className="text-2xl md:text-[26px] font-bold leading-snug mb-4">
                  {card.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${card.descriptionStyle}`}
                >
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
