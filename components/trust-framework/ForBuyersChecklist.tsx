"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

interface ChecklistCard {
  id: string;
  title: string;
  description: string;
}

const CHECKLIST_ITEMS: ChecklistCard[] = [
  {
    id: "dimension",
    title: "Dimension",
    description:
      "Which signal is this — identity, credential, eligibility, reputation?",
  },
  {
    id: "scope",
    title: "Scope",
    description: "Does it apply to this service and jurisdiction?",
  },
  {
    id: "currentness",
    title: "Currentness",
    description: "When was it evaluated? Is it stale or unavailable?",
  },
  {
    id: "experience",
    title: "Experience",
    description: "Read reviews with their recency — separately from checks.",
  },
  {
    id: "process",
    title: "Process",
    description: "Is there an open dispute or concern? It isn't a finding.",
  },
] as const;

export default function ForBuyersChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="for-buyers-checklist"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FOR BUYERS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[56px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Use trust information <br />
              <span className="text-[#0E5A44]">responsibly.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            A decision checklist — tick each as you review a profile. <br />
            <span className="italic">
              ZoikoRum doesn't make the decision for you.
            </span>
          </p>
        </div>

        {/* 5 Interactive Checklist Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = checkedIds.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`bg-white rounded-[24px] p-6 border transition-all cursor-pointer shadow-xs flex flex-col justify-between ${
                  isChecked
                    ? "border-[#0E5A44] ring-1 ring-[#0E5A44]/20"
                    : "border-black/10 hover:border-black/20"
                }`}
              >
                {/* Checkbox Icon Box */}
                <div
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors mb-6 ${
                    isChecked
                      ? "bg-[#0E5A44] border-[#0E5A44] text-white"
                      : "border-black/20 bg-gray-50 text-transparent"
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-base font-bold text-[#111827] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Progress Indicator Footer */}
        <div className="pt-2">
          <p className="text-xs font-mono text-[#6B7280]">
            {checkedIds.length} of 5 reviewed — you remain responsible for
            assessing suitability.
          </p>
        </div>
      </div>
    </section>
  );
}
