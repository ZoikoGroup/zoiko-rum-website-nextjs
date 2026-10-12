"use client";

import React from "react";

const EVIDENCE_CARDS = [
  {
    title: "Verification reference",
    description: "What was checked, when and by which process.",
    isHighlighted: false,
  },
  {
    title: "Contract record",
    description:
      "Proposal, SOW versions, material changes and execution state.",
    isHighlighted: false,
  },
  {
    title: "Approval evidence",
    description: "Object, version, authority, outcome, actor and timestamp.",
    isHighlighted: false,
  },
  {
    title: "Delivery and acceptance",
    description: "Milestones, submitted evidence and acceptance state.",
    isHighlighted: false,
  },
  {
    title: "Payment record",
    description: "Funding, release, holds, refunds and provider references.",
    isHighlighted: false,
  },
  {
    title: "Exception record",
    description:
      "Requirement, scope, reason, authority, decision and lifecycle.",
    isHighlighted: false,
  },
  {
    title: "Audit export",
    description: "Authorized, source-linked records in supported formats.",
    isHighlighted: false,
  },
  {
    title: "Audit & Reporting",
    description:
      "The authoritative home for cross-engagement reports and controlled exports.",
    isHighlighted: true,
  },
] as const;

export default function EnterpriseEvidenceAndReporting() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Evidence & reporting
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Evidence by design.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Important actions stay connected to durable engagement records: what
            changed, which version, who acted, under which authority or policy,
            and what followed.
          </p>
        </div>

        {/* 4x2 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {EVIDENCE_CARDS.map((card, index) => {
            if (card.isHighlighted) {
              return (
                <div
                  key={index}
                  className="bg-[#0E2430] text-white rounded-2xl p-8 shadow-sm flex flex-col justify-between"
                >
                  <h3 className="text-xl font-bold mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            }

            return (
              <div
                key={index}
                className="bg-white text-[#0E2430] rounded-2xl p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
