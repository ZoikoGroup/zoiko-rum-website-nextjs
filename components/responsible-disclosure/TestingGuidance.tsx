"use client";

import React from "react";

interface GuidanceCard {
  title: string;
  description: string;
  footerTag: string;
}

const GUIDANCE_CARDS: GuidanceCard[] = [
  {
    title: "Authorization",
    description: "Exact approved policy wording only.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Denial of service / load",
    description: "Allowed or prohibited only as the policy states.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Automated scanning",
    description: "Rates and limits only from the approved policy.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Social engineering",
    description: "Stated only if the policy defines it.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Physical testing",
    description: "Stated only if the policy defines it.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Data access",
    description: "Minimum proof — stop once sufficient; no unrelated data.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Persistence / lateral movement",
    description: "Not encouraged; exact boundary from policy.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Destructive modification",
    description: "Not encouraged; exact boundary from policy.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Customer impact",
    description: "Avoid disruption and unnecessary user interaction.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
  {
    title: "Testing outside scope",
    description: "Never normalized or implied forgiven.",
    footerTag: "EXACT WORDING FROM CURRENT POLICY",
  },
] as const;

export default function TestingGuidance() {
  return (
    <section
      id="testing"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                TESTING GUIDANCE
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Exact permissions <br />
              and prohibitions — <br />
              <span className="text-[#0E5A44]">only from the policy.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            The page itself grants nothing. Any wording that reads as
            permission, waiver or legal protection comes only from approved
            Legal/Security language.
          </p>
        </div>

        {/* 10 Cards Grid (5 columns x 2 rows on large screens) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {GUIDANCE_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] p-5 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-bold text-[#111827] leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                  {card.description}
                </p>
              </div>

              <span className="text-[9.5px] font-mono font-bold tracking-wider text-[#9CA3AF] uppercase pt-3 border-t border-black/5">
                {card.footerTag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
