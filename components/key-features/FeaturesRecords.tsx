"use client";

import React from "react";

interface RecordCard {
  ref: string;
  badge: string;
  badgeType: "green" | "blue" | "gray";
  title: string;
  description: string;
  access: string;
}

const DOSSIER_CARDS: RecordCard[] = [
  {
    ref: "ENG-[ref]",
    badge: "Current",
    badgeType: "green",
    title: "Verification record",
    description: "What was verified, when and by which process.",
    access: "Access: buyer, professional",
  },
  {
    ref: "ENG-[ref]",
    badge: "Current",
    badgeType: "green",
    title: "Engagement dossier",
    description:
      "Proposal, agreement, scope revisions, milestones, changes and approvals.",
    access: "Access: engagement roles",
  },
  {
    ref: "ENG-[ref]",
    badge: "Updated [date]",
    badgeType: "blue",
    title: "Payment record",
    description:
      "Funding, releases, holds, refunds and provider references.",
    access: "Access: finance roles",
  },
  {
    ref: "ENG-[ref]",
    badge: "None",
    badgeType: "gray",
    title: "Dispute record",
    description:
      "Filing, evidence, timeline and resolution, where applicable.",
    access: "Access: parties",
  },
  {
    ref: "ENG-[ref]",
    badge: "On request",
    badgeType: "gray",
    title: "Audit export",
    description: "Authorized events in structured formats.",
    access: "Access: authorized reviewers",
  },
];

export default function FeaturesRecords() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Step Number Tag */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
            7
          </span>
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Retain defensible records
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          One coherent record when the work is done.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-12 max-w-2xl">
          Verification, agreement, payment, dispute and audit outputs stay
          connected to the engagement.
        </p>

        {/* 5 Cards Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {DOSSIER_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between min-h-[220px]"
            >
              <div>
                {/* Top Row: Ref & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-[#718796] font-mono">
                    {card.ref}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      card.badgeType === "green"
                        ? "bg-[#E3F1EA] text-[#0B6657]"
                        : card.badgeType === "blue"
                        ? "bg-[#E1ECF7] text-[#1D4ED8]"
                        : "bg-[#F1F3F0] text-[#5A6A78]"
                    }`}
                  >
                    {card.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] mb-2 leading-snug">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[#5A6A78] leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Footer Access */}
              <div className="pt-4 mt-4 border-t border-gray-100 text-[11px] text-[#718796]">
                {card.access}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
