"use client";

import React from "react";

interface EnforceabilityCard {
  eyebrow: string;
  title: string;
  description: string;
  footerText: string;
  isHighlighted?: boolean;
}

const ENFORCEABILITY_CARDS: EnforceabilityCard[] = [
  {
    eyebrow: "GOVERNANCE PRINCIPLE",
    title: "Expected posture",
    description: "Plain-language principles with their owner.",
    footerText: "Not automatically a contract clause.",
  },
  {
    eyebrow: "BINDING PLATFORM RULE",
    title: "Source-owned rules",
    description:
      "Shown with the authoritative source, version and effective scope.",
    footerText: "Enforceability comes from the owner — not this page.",
    isHighlighted: true,
  },
  {
    eyebrow: "ORGANIZATION POLICY",
    title: "Scoped requirements",
    description: "Labelled with tenant and context scope.",
    footerText: "Applies only where the authoritative policy says.",
  },
  {
    eyebrow: "GUIDANCE & EXAMPLES",
    title: "Illustrative only",
    description: "Clearly labelled, non-binding guidance.",
    footerText: "No breach implication.",
  },
];

export default function WhatThisPageGovernsSection() {
  return (
    <section
      id="what-it-governs"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHAT THIS PAGE GOVERNS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-4">
            Not everything here is <br />
            <span className="text-[#0E5A44]">equally enforceable.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-xl leading-relaxed">
            ZoikoRum does not certify a person's character or guarantee
            professional performance. Verification, reviews, policy, disputes
            and concern outcomes remain distinct source-owned processes.
          </p>
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {ENFORCEABILITY_CARDS.map((card, idx) => (
            <div
              key={idx}
              className={`rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-8 transition-all ${
                card.isHighlighted
                  ? "bg-[#11161D] text-white border border-[#11161D] shadow-[0_8px_24px_#00000033]"
                  : "bg-white/80 border border-black/10 shadow-[0_4px_16px_#0000000F]"
              }`}
            >
              {/* Card Top Header & Main Text */}
              <div className="flex flex-col gap-3">
                <span
                  className={`font-mono text-[10px] font-bold tracking-widest uppercase ${
                    card.isHighlighted ? "text-[#34D1BF]" : "text-[#0E5A44]"
                  }`}
                >
                  {card.eyebrow}
                </span>

                <h3
                  className={`text-lg font-bold leading-snug ${
                    card.isHighlighted ? "text-white" : "text-[#111827]"
                  }`}
                >
                  {card.title}
                </h3>

                <p
                  className={`text-xs leading-relaxed font-normal ${
                    card.isHighlighted ? "text-gray-300" : "text-[#4B5563]"
                  }`}
                >
                  {card.description}
                </p>
              </div>

              {/* Footer Divider & Subtext */}
              <div
                className={`pt-4 border-t ${
                  card.isHighlighted ? "border-white/10" : "border-black/10"
                }`}
              >
                <p
                  className={`text-[11px] leading-tight font-normal ${
                    card.isHighlighted ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {card.footerText}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
