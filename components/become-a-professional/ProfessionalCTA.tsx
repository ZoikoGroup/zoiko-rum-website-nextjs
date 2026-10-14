"use client";

import React from "react";

const CTA_CARDS = [
  {
    subtitle: "New applicant",
    description:
      "Start with your profile and services, then complete the requirements relevant to your work.",
    style:
      "bg-[#0B6657] text-white border-transparent shadow-md hover:bg-[#095246] transition-colors",
    subtitleStyle: "text-gray-200",
    descriptionStyle: "text-gray-100 font-medium",
  },
  {
    subtitle: "Returning applicant",
    description:
      "Continue where you left off and see what’s complete, pending or needs attention.",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
  {
    subtitle: "Need help",
    description:
      "Questions about onboarding, verification or your application status?",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
  {
    subtitle: "Understand tiers",
    description:
      "Learn about the separate Professional Tiers model before or after joining.",
    style:
      "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm hover:border-[#0B6657] transition-colors",
    subtitleStyle: "text-gray-500",
    descriptionStyle: "text-gray-600",
  },
] as const;

export default function ProfessionalCTA() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center text-center">
        {/* Main Section Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-16 max-w-5xl">
          Bring your expertise to a marketplace built for clearer professional
          engagements.
        </h2>

        {/* 4 Call-To-Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left">
          {CTA_CARDS.map((card, index) => (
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
