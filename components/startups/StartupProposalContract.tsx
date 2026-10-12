"use client";

import React, { useState } from "react";
import Image from "next/image";

interface FeatureItem {
  title: string;
  desc: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Proposal comparison",
    desc: "Scope, approach, terms, timeline and milestones side by side, latest version visible.",
  },
  {
    title: "Change awareness",
    desc: "Material changes between versions are highlighted before you decide.",
  },
  {
    title: "Scope clarity",
    desc: "Deliverables, responsibilities, exclusions and acceptance criteria where used.",
  },
  {
    title: "Authority, only when it applies",
    desc: "If formal approval or signature authority is configured, see who can act and why. Otherwise the founder path stays simple.",
  },
  {
    title: "Executed means fixed",
    desc: "The signed version is immutable. Amendments and change orders create new versions instead of overwriting history.",
  },
];

export default function StartupProposalContract() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-20 py-24 border-t border-white/5">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Copy & Feature Points */}
        <div className="lg:col-span-6 flex flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#63D6A6]">
              Proposal, scope & contract
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.12] mb-3">
            Startup speed. Clear versions.
          </h2>

          <p className="text-[#C6D2D7] text-base md:text-[17px] leading-relaxed font-normal mb-8">
            Move from proposal to scope, agreement, milestones and change with clear versions and responsibilities.
          </p>

          {/* 5 Feature Items matching Figma */}
          <div className="space-y-4">
            {FEATURES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`transition-all rounded-xl cursor-pointer ${
                    isActive
                      ? "bg-[rgba(99,214,166,0.1)] border border-[rgba(99,214,166,0.3)] p-4 sm:p-5"
                      : "p-2.5 sm:px-4 sm:py-3 hover:bg-white/[0.03]"
                  }`}
                >
                  <h3 className="text-base sm:text-[17px] font-semibold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B9C4C9] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Visual Preview */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-[578px] rounded-3xl overflow-hidden border border-white/10 bg-[#09161E] shadow-2xl">
            <Image
              src="/images/startups/proposal-contract-preview.png"
              alt="Proposal Scope and Contract Preview"
              width={578}
              height={557}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
