"use client";

import React from "react";
import {
  ListChecks,
  FileText,
  FileCheck,
  Search,
  ArrowRight,
} from "lucide-react";

const FEATURE_ITEMS = [
  {
    icon: ListChecks,
    title: "Controlled sourcing",
    description:
      "Define the need and the requirements that matter for this engagement.",
  },
  {
    icon: FileText,
    title: "Explicit authority",
    description:
      "Keep reviewers, approvers, budget, contract and acceptance roles distinct.",
  },
  {
    icon: FileCheck,
    title: "Connected engagement",
    description:
      "Keep agreement, milestones, changes and relevant payment state connected.",
  },
  {
    icon: Search,
    title: "Evidence & oversight",
    description:
      "Trace important decisions and changes back to source records where authorized.",
  },
];

const SCENARIO_CARDS = [
  {
    title: "Program and initiative expertise",
    description:
      "Bring in specialist advisory or delivery expertise for a defined outcome.",
    boundary: "structured engagement, not staffing administration.",
    highlight: false,
  },
  {
    title: "Procurement and commercial support",
    description:
      "Coordinate expert sourcing under your configured buyer controls and review.",
    boundary:
      "not statutory procurement advice or an e-procurement replacement.",
    highlight: false,
  },
  {
    title: "Legal, finance, technology and consulting work",
    description:
      "Find professional or firm capability and keep clear engagement records.",
    boundary:
      "availability varies; regulated services remain the professional's responsibility.",
    highlight: false,
  },
  {
    title: "Cross-functional review",
    description:
      "Bring procurement, legal, finance and program owners into one governed handoff.",
    boundary: "shared context, with no role inflation.",
    highlight: false,
  },
  {
    title: "Oversight and audit preparation",
    description:
      "Review decisions, changes, approvals and engagement evidence.",
    boundary:
      "source-linked evidence where authorized; no legal sufficiency guarantee.",
    highlight: false,
  },
  {
    title: "Have a defined need?",
    description:
      "Capture the outcome and context your team needs to evaluate, then invite the right reviewers.",
    boundary: "",
    highlight: true,
  },
];

export default function PublicSectorExpertise() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Top 4-Column Feature Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-300/80 rounded-t-xl mb-20">
          {FEATURE_ITEMS.map((item, index) => {
            const IconComponent = item.icon;
            const isLast = index === FEATURE_ITEMS.length - 1;
            return (
              <div
                key={index}
                className={`p-6 border-b sm:border-b-0 ${!isLast ? "lg:border-r" : ""} border-gray-300/80 flex flex-col items-start`}
              >
                <div className="mb-3 text-[#0E2430]">
                  <IconComponent className="w-5 h-5 stroke-[2]" />
                </div>
                <h3 className="font-semibold text-base mb-1 text-[#0E2430]">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-snug">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              Where public-sector teams need external expertise
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Professional expertise for public-sector outcomes, with clearer
            control around the engagement.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Each scenario shows what ZoikoRum supports and where its
            responsibility ends.
          </p>
        </div>

        {/* 3x2 Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCENARIO_CARDS.map((card, index) => {
            if (card.highlight) {
              return (
                <div
                  key={index}
                  className="bg-[#0E2430] rounded-2xl p-8 shadow-md flex flex-col justify-between text-white"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed mb-8">
                      {card.description}
                    </p>
                  </div>
                 
                </div>
              );
            }

            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#0E2430] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>
                <div className="pt-6 border-t border-gray-100">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    <strong className="font-semibold text-gray-700">
                      Boundary:
                    </strong>{" "}
                    {card.boundary}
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
