"use client";

import React from "react";

const USE_CASES = [
  {
    title: "Specialist advisory and consulting",
    description: "Defined outcomes with scoped milestones and clear terms.",
  },
  {
    title: "Professional project delivery",
    description: "Deliverables, evidence and acceptance tied to each milestone.",
  },
  {
    title: "Multi-team procurement",
    description:
      "Shared workspaces, approvals and consolidated records across teams.",
  },
];

const ACCOUNTABILITY_PILLARS = [
  {
    title: "Eligibility evidence",
    description: "Specific checks, status and limits on every profile.",
  },
  {
    title: "Agreed terms",
    description: "Scope, price, milestones and dispute terms before work begins.",
  },
  {
    title: "Payment controls",
    description: "Through approved payment partners, where available.",
  },
  {
    title: "Engagement records",
    description:
      "Activity, decisions, invoices and release evidence together.",
  },
];

export default function PricingUseCases() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Block A: Built for real professional work */}
        <div className="mb-20">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#0B6657]" />
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Where teams use it
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-8">
            Built for real professional work.
          </h2>

          {/* 3 White Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {USE_CASES.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-start"
              >
                <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Block B: Built for accountable engagements */}
        <div>
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#0D1C27] tracking-tight mb-8">
            Built for accountable engagements.
          </h2>

          {/* 4 Columns with Top Border */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ACCOUNTABILITY_PILLARS.map((col) => (
              <div key={col.title} className="pt-4 border-t-2 border-[#1E3544]">
                <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-2">
                  {col.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                  {col.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
