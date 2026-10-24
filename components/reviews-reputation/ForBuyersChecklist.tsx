"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

interface BuyerCheckItem {
  id: string;
  title: string;
  question: string;
}

const CHECKLIST_ITEMS: BuyerCheckItem[] = [
  {
    id: "method",
    title: "Method",
    question: "Is there a methodology link and version?",
  },
  {
    id: "count",
    title: "Count",
    question: "How many reviews sit behind the summary?",
  },
  {
    id: "recency",
    title: "Recency",
    question: "How recent is the experience?",
  },
  {
    id: "context",
    title: "Context",
    question: "Does it match the work you need?",
  },
  {
    id: "verification",
    title: "Verification",
    question: "Check the separate verification dimensions too.",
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
      id="for-buyers"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FOR BUYERS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Use feedback <span className="text-[#0E5A44]">responsibly.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            A quick checklist while you read a profile.
          </p>
        </div>

        {/* Interactive 5 Cards Checklist Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = checkedIds.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`bg-white rounded-[24px] p-6 border transition-all cursor-pointer flex flex-col justify-between gap-6 ${
                  isChecked
                    ? "border-[#0E5A44] shadow-md bg-[#FCFBF9]"
                    : "border-black/10 hover:border-black/20 shadow-[0_4px_12px_#0000001A]"
                }`}
              >
                {/* Custom Checkbox Pill */}
                <div
                  className={`w-7 h-7 rounded-xl border flex items-center justify-center transition-colors ${
                    isChecked
                      ? "bg-[#0E5A44] border-[#0E5A44] text-white"
                      : "border-black/15 bg-gray-50 text-transparent"
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>

                {/* Card Info */}
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-sm font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                    {item.question}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Counter Summary Status */}
        <div className="text-xs font-mono font-medium text-[#6B7280]">
          {checkedIds.length} of {CHECKLIST_ITEMS.length} reviewed — the
          decision stays yours.
        </div>
      </div>
    </section>
  );
}
