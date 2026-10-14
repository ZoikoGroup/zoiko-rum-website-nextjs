"use client";

import React from "react";

const TOP_CAPABILITIES = [
  {
    title: "Eligibility",
    description:
      "Only professionals meeting the engagement's requirements proceed.",
  },
  {
    title: "Authority",
    description:
      "Requester, approver, budget owner and acceptance authority can be explicit.",
  },
  {
    title: "Contracts & change",
    description:
      "Approved templates, scope versions and change orders stay connected.",
  },
  {
    title: "Payment controls",
    description:
      "Funding and release can follow milestone and approval state, where supported.",
  },
];

const BOTTOM_CAPABILITIES = [
  {
    title: "Audit-ready record",
    description:
      "Key actions, versions and approvals retained and exportable, where authorized.",
  },
  {
    title: "Exceptions",
    description: "Overrides are intentional, permissioned and recorded.",
  },
  {
    title: "Identity & integration",
    description:
      "SSO, APIs, integrations and reporting may be enterprise capabilities, where implemented.",
  },
];

export default function FeaturesEnterpriseControl() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-[#163548]">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#63D6A6]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#63D6A6] tracking-wide">
            Enterprise control layer
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.12] mb-3">
          Marketplace speed. Enterprise control.
        </h2>

        {/* Subtitle */}
        <p className="text-[#9DB0BD] text-sm sm:text-base leading-relaxed mb-10 max-w-2xl">
          The same seven capabilities, with organization-wide policy, authority and
          evidence around them. A preview here; detail lives with each owner.
        </p>

        {/* Top Row: 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {TOP_CAPABILITIES.map((card) => (
            <div
              key={card.title}
              className="bg-[#132A38]/70 rounded-2xl p-5 border border-[#1E4154] text-white shadow-sm flex flex-col justify-start min-h-[140px]"
            >
              <h3 className="text-sm sm:text-[15px] font-bold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#9DB0BD] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Row: 3 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {BOTTOM_CAPABILITIES.map((card) => (
            <div
              key={card.title}
              className="bg-[#132A38]/70 rounded-2xl p-5 border border-[#1E4154] text-white shadow-sm flex flex-col justify-start min-h-[140px]"
            >
              <h3 className="text-sm sm:text-[15px] font-bold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#9DB0BD] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
