"use client";

import React from "react";
import Image from "next/image";

interface MatchBadge {
  label: string;
  text: string;
  style: string;
}

interface FeatureCard {
  title: string;
  type: "match" | "text";
  badges?: readonly MatchBadge[];
  description?: string;
}

const FEATURE_CARDS: readonly FeatureCard[] = [
  {
    title: "Why these matches?",
    type: "match",
    badges: [
      {
        label: "Trust fact",
        text: "Credential verified · checked 12 Aug 2026",
        style: "bg-[#E2F0E8] text-[#0B6657]",
      },
      {
        label: "Match explanation",
        text: "Relevant to your stated FP&A need and US service geography",
        style: "bg-[#EBF3F5] text-[#0E2430]",
      },
    ],
  },
  {
    title: "Notes are team context",
    type: "text",
    description:
      "Evaluation notes are private to your team, tied to the requirement version they refer to, and never change a professional’s trust state or act as public reviews.",
  },
  {
    title: "A shortlist change isn’t an approval",
    type: "text",
    description:
      "Adding or removing a candidate is recorded with who and when, if you’re authorized to see it. Formal decisions happen in the owning workflow.",
  },
] as const;

export default function TeamEvaluationShortlists() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Shared evaluation & shortlists
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Compare professional expertise with the same context, not separate
            tabs and private spreadsheets.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Compare two to four candidates on source-backed facts only. Missing
            information is shown as missing, never filled in.
          </p>
        </div>

        {/* Hero Image Container */}
        <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden mb-8">
          <Image
            src="/images/teams/3.png"
            alt="Shared evaluation and shortlists interface showing candidate comparison across source-backed facts"
            fill
            className="object-cover"
            sizes="(max-w-7xl) 100vw, 100vw"
            priority
          />
        </div>

        {/* Bottom 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {FEATURE_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200/80 shadow-sm flex flex-col justify-start text-left"
            >
              <h3 className="text-xl font-bold text-[#0E2430] mb-4">
                {card.title}
              </h3>

              {card.type === "match" && card.badges ? (
                <div className="flex flex-col gap-4">
                  {card.badges.map((badge, bIdx) => (
                    <div key={bIdx} className="flex flex-col items-start">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold mb-1.5 ${badge.style}`}
                      >
                        {badge.label}
                      </span>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {badge.text}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-600 leading-relaxed">
                  {card.description ?? ""}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
