"use client";

import React from "react";

const CONTRACT_CARDS = [
  {
    title: "Contract and SOW",
    description:
      "Draft, review-required or executed version, with parties and authority summarized.",
    badge: "SOW v2 • executed",
    badgeType: "green",
    isActionCard: false,
  },
  {
    title: "Scope and deliverables",
    description:
      "A structured summary of outcomes and deliverables for the current version, not the full legal text.",
    badge: "4 deliverables",
    badgeType: "gray",
    isActionCard: false,
  },
  {
    title: "Milestones and acceptance",
    description: "Current milestone state and the next authorized decision.",
    badge: "M2 • awaiting acceptance",
    badgeType: "amber",
    isActionCard: false,
  },
  {
    title: "Change orders",
    description:
      "Material change indicator, version comparison and reapproval where applicable.",
    badge: "CO-2 • reapproval required",
    badgeType: "amber",
    isActionCard: false,
  },
  {
    title: "Evidence links",
    description: "Version and approval events flow into the engagement record.",
    badge: "Record current",
    badgeType: "green",
    isActionCard: false,
  },
  {
    title: "Explore Contracts & Controls",
    description: "The full agreement lifecycle lives with Contracts.",
    badge: "",
    badgeType: "",
    isActionCard: true,
  },
] as const;

export default function EnterpriseContracts() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Contracts, milestones & change
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Keep commercial intent versioned and operational.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            The contract, its scope and every change stay tied to the
            engagement. Executed terms are never silently changed.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {CONTRACT_CARDS.map((card, index) => {
            if (card.isActionCard) {
              return (
                <div
                  key={index}
                  className="bg-[#0B6657] text-white rounded-2xl p-8 shadow-sm flex flex-col"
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
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                {card.badge && (
                  <div>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        card.badgeType === "green"
                          ? "bg-[#E2F0E8] text-[#0B6657]"
                          : card.badgeType === "amber"
                            ? "bg-[#FEF3C7] text-[#92400E]"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {card.badge}
                    </span>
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
