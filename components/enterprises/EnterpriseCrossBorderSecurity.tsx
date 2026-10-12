"use client";

import React from "react";

const SECURITY_ITEMS = [
  {
    title: "Cross-border engagement",
    description:
      "Service geography, eligibility, contract, currency and local constraints shown when relevant.",
  },
  {
    title: "Security",
    description:
      "Implemented controls, privacy and responsible disclosure live in Security & Compliance.",
  },
  {
    title: "Identity and access",
    description:
      "Role-based access and enterprise identity integration where implemented for your program.",
  },
  {
    title: "APIs and webhooks",
    description:
      "See the developer and integration documentation for available capabilities.",
  },
  {
    title: "Procurement pack",
    description:
      "Approved security, privacy, governance and legal materials, each with an owner, version and review date.",
  },
  {
    title: "Availability",
    description:
      "Program, service, payment and integration availability shown wherever it matters to your decision.",
  },
] as const;

export default function EnterpriseCrossBorderSecurity() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-4xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Cross-border, security & integrations
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Global expertise, jurisdiction-aware controls.
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-2xl leading-relaxed">
            Expertise crosses borders, but eligibility, regulated services,
            contracting, payments, tax, privacy and data handling can differ.
            ZoikoRum surfaces those differences instead of implying they’re the
            same everywhere.
          </p>
        </div>

        {/* 3x2 Feature Grid with Top Borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12 w-full">
          {SECURITY_ITEMS.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-start pt-6 border-t-3 border-[#10212B]"
            >
              <h3 className="font-bold text-lg text-[#0E2430] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
