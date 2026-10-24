"use client";

import React from "react";

interface IntegrityCard {
  tag: string;
  title: string;
  description: string;
}

const INTEGRITY_CARDS: IntegrityCard[] = [
  {
    tag: "ELIGIBILITY",
    title: "Who can leave feedback",
    description:
      "Determined by the authoritative review policy for the engagement context.",
  },
  {
    tag: "MODERATION",
    title: "Content handling",
    description:
      "Visibility and moderation states come from the source, with safe neutral wording.",
  },
  {
    tag: "RANKING",
    title: "Separate governance",
    description:
      "Search may consume approved signals under its own rules — no formula or placement promised here.",
  },
] as const;

export default function ReviewIntegritySection() {
  return (
    <section
      id="integrity"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              REVIEW INTEGRITY
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Who can review, and <br />
            how content is handled, <br />
            <span className="text-[#0E5A44]">is source-owned.</span>
          </h2>
        </div>

        {/* 3 Dark Integrity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {INTEGRITY_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#0F151B] rounded-[28px] p-6 sm:p-8 text-white border border-white/10 shadow-lg flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase">
                  {card.tag}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {card.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed pt-4 border-t border-white/10">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
