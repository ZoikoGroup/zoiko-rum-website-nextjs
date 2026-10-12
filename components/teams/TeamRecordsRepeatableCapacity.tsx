"use client";

import React from "react";

const RECORDS_CARDS = [
  {
    title: "Requirement history",
    description: "Outcome, filters, collaborators and lifecycle state.",
    footer: "Never used to infer headcount strategy.",
    isHighlighted: false,
  },
  {
    title: "Shortlist history",
    description:
      "Candidates considered, linked to current profiles where retention allows.",
    footer: "No hidden rejection reasons or candidate scores.",
    isHighlighted: false,
  },
  {
    title: "Engagement dossier",
    description:
      "Proposal, executed agreement, scope versions, milestones, changes and approvals.",
    footer: "Linked to source, never copied uncontrolled.",
    isHighlighted: false,
  },
  {
    title: "Payment record",
    description:
      "Funding, release, hold and refund references you’re permitted to see.",
    footer: "Hidden from unauthorized collaborators.",
    isHighlighted: false,
  },
  {
    title: "Completion context",
    description:
      "What was delivered and closed, with permitted outcome evidence.",
    footer: "Not turned into a quality guarantee.",
    isHighlighted: false,
  },
  {
    title: "Reusable brief",
    description:
      "Start a new draft from a past requirement after confirming today’s need, market and terms.",
    footer: "",
    isHighlighted: true,
  },
] as const;

export default function TeamRecordsRepeatableCapacity() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Team records & repeatable capacity
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Keep the engagement history your team needs for the next
            decision.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Practical team memory, without workforce planning, hidden profiling
            or predictive scores.
          </p>
        </div>

        {/* 3x2 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {RECORDS_CARDS.map((card, index) => {
            if (card.isHighlighted) {
              return (
                <div
                  key={index}
                  className="bg-[#E3F1EA] border border-[#C7E3D5] text-[#0E2430] rounded-2xl p-8 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-bold mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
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
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>
                {card.footer && (
                  <div className="pt-4 border-t border-gray-100 text-xs text-gray-500">
                    {card.footer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
