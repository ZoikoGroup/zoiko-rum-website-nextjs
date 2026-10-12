"use client";

import React from "react";
import Image from "next/image";

const AUTHORITY_ITEMS = [
  {
    title: "Decision packet",
    description:
      "Scope and version, policy basis, relevant evidence and permitted rationale in one place.",
    isHighlighted: true,
  },
  {
    title: "Delegation never broadens authority",
    description: "Delegated decisions stay within the delegator's limits.",
    isHighlighted: false,
  },
  {
    title: "Silence isn’t approval",
    description:
      "Escalation shows status only. A timeout never implies approval unless the governing rule says so and discloses it.",
    isHighlighted: false,
  },
  {
    title: "Material change means reapproval",
    description:
      "A changed scope or contract invalidates stale approval readiness.",
    isHighlighted: false,
  },
] as const;

export default function EnterpriseApprovalAuthority() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content & List */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#63D6A6] uppercase">
              Approval authority
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-white mb-4">
            Every decision names its object, its version and its
            authority.
          </h2>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10">
            Requester, approver, budget owner and acceptance authority are
            explicit where configured. Approval Workflows owns routing and
            outcomes.
          </p>

          {/* Items List */}
          <div className="flex flex-col gap-4 w-full">
            {AUTHORITY_ITEMS.map((item, index) => {
              if (item.isHighlighted) {
                return (
                  <div
                    key={index}
                    className="bg-[#63D6A61A] border border-[#63D6A64D] rounded-2xl p-6 flex flex-col items-start text-left"
                  >
                    <h3 className="font-bold text-base text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  className="bg-transparent border border-transparent p-2 flex flex-col items-start text-left"
                >
                  <h3 className="font-bold text-base text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden">
            <Image
              src="/images/enterprises/4.png"
              alt="Approval authority interface illustration showing decision packets and team review workflow"
              width={900}
              height={900}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
