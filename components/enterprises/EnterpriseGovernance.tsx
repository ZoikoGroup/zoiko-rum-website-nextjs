"use client";

import React from "react";
import Image from "next/image";

const GOVERNANCE_FEATURES = [
  {
    title: "Professional eligibility",
    description:
      "Apply engagement requirements to the professional or firm before commitment.",
  },
  {
    title: "Approval authority",
    description:
      "Route governed decisions to the people authorized to make them.",
  },
  {
    title: "Operational contracts",
    description:
      "Keep scope, agreements, milestones and material changes connected.",
  },
  {
    title: "Payment-state control",
    description:
      "Connect supported funding and release conditions to engagement state.",
  },
  {
    title: "Defensible records",
    description:
      "Retain source-linked evidence of versions, decisions and events.",
  },
] as const;

export default function EnterpriseGovernance() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Top 5-Column Feature Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-gray-300/80 rounded-t-xl mb-20">
          {GOVERNANCE_FEATURES.map((item, index) => {
            const isLast = index === GOVERNANCE_FEATURES.length - 1;
            return (
              <div
                key={index}
                className={`p-6 border-b sm:border-b-0 ${!isLast ? "lg:border-r" : ""} border-gray-300/80 flex flex-col items-start`}
              >
                <h3 className="font-bold text-base mb-2 text-[#0E2430]">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Section Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-6 h-[2px] bg-[#2E6945]" />
              <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
                Enterprise governance
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.1] max-w-xl tracking-tight text-[#0E2430]">
              Marketplace speed. Enterprise control.
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-center pt-2">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Governance follows the professional-services engagement, so teams
              don’t have to choose between access to expertise and accountable
              control. Requirements, authority, approvals, contracts, payment
              state, exceptions and evidence stay connected to the lifecycle.
            </p>
          </div>
        </div>

        {/* Subheading & Image Container */}
        <div className="w-full flex flex-col items-start text-left">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0E2430] mb-8">
            Built for the teams that govern external expertise.
          </h3>

          <div className="relative w-full rounded-3xl overflow-hidden">
            <Image
              src="/images/enterprises/2.png"
              alt="Built for the teams that govern external expertise showing board room meeting connected to global professional talent pool"
              width={1400}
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
