"use client";

import React from "react";

interface RecordCard {
  title: string;
  description: string;
  isDark?: boolean;
}

const records: RecordCard[] = [
  {
    title: "Verification record",
    description: "What was checked, when, and by which process.",
  },
  {
    title: "Proposal & scope history",
    description:
      "Current and prior versions, milestones and commercial context.",
  },
  {
    title: "Executed agreement",
    description: "Agreement, signatures and approval state.",
  },
  {
    title: "Delivery & acceptance",
    description: "Submissions, evidence, acceptance and change history.",
  },
  {
    title: "Payment record",
    description:
      "Funding, releases, holds, refunds and provider references.",
  },
  {
    title: "Dispute record",
    description:
      "Filing, evidence, timeline and resolution, where applicable.",
  },
  {
    title: "Dossier & audit export",
    description: "Authorized events and records in supported formats.",
  },
  {
    title: "Retention",
    description: "Retention periods follow the applicable policy.",
    isDark: true,
  },
];

export default function EngagementRecords() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#0B6657] font-semibold text-xs sm:text-sm tracking-wide">
              — Engagement outputs &amp; evidence
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0D1C27] mb-3 leading-[1.15]">
            What every engagement leaves behind.
          </h2>

          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed">
            Seven records, each available to the people authorized to see it.
          </p>
        </div>

        {/* 8 Cards in a 4-column responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {records.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 sm:p-7 transition-all flex flex-col justify-between ${
                item.isDark
                  ? "bg-[#0E2430] text-white shadow-md"
                  : "bg-white border border-gray-200/80 shadow-sm hover:border-gray-300 text-[#0D1C27]"
              }`}
            >
              <div>
                <h3
                  className={`text-sm sm:text-base font-bold mb-2.5 ${
                    item.isDark ? "text-white" : "text-[#0D1C27]"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-xs sm:text-[13px] leading-relaxed ${
                    item.isDark ? "text-[#9DB0BD]" : "text-[#5A6A78]"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
