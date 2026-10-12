"use client";

import React from "react";
import { Check, X } from "lucide-react";

const SECURITY_ITEMS = [
  {
    title: "Security",
    description:
      "Current approved controls and certifications are published by Security & Compliance.",
  },
  {
    title: "Privacy",
    description:
      "Data minimization, purpose-limited access and permission-filtered evidence, with public and operational data kept separate.",
  },
  {
    title: "Jurisdiction and data handling",
    description:
      "Only approved, current availability statements. No residency, sovereignty or government-cloud claims without evidence.",
  },
];

export default function SecurityCompliance() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              Security, privacy & responsible AI
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Use assistance to understand the work, not to replace accountable
            decisions.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Assurance details live with Security & Compliance. This page shows
            only current, approved statements.
          </p>
        </div>

        {/* 3-Column Security / Privacy / Jurisdiction Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pb-16 border-b border-gray-300/80 mb-16">
          {SECURITY_ITEMS.map((item, index) => (
            <div key={index} className="flex flex-col items-start text-left">
              <h3 className="text-lg font-bold text-[#0E2430] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom 2 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          {/* Card 1: AI may help */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-[#E6F4EA] text-[#2E6945] flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <h3 className="text-lg font-bold text-[#0E2430]">
                  AI may help
                </h3>
              </div>

              <ul className="space-y-3 text-sm text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">•</span>
                  <span>Structure a need into categories and capabilities</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">•</span>
                  <span>Explain why a match appeared</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">•</span>
                  <span>Summarize proposals and records</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">•</span>
                  <span>Surface visible blockers</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 leading-relaxed">
                Where AI materially influences a suggestion, it's labeled, with
                the factors used.
              </p>
            </div>
          </div>

          {/* Card 2: AI never decides (#FBF7F1 background) */}
          <div className="bg-[#FBF7F1] rounded-2xl p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-[#FCE8E6] text-[#C53030] flex items-center justify-center">
                  <X className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <h3 className="text-lg font-bold text-[#0E2430]">
                  AI never decides
                </h3>
              </div>

              <p className="text-sm text-gray-700 leading-relaxed mb-8">
                Professional eligibility, award or selection, approval, contract
                execution, delivery acceptance, payment or refund, disputes,
                compliance or legal conclusions.
              </p>
            </div>
            <div className="pt-4 opacity-0 pointer-events-none">
              <p className="text-xs">Spacer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
