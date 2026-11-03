"use client";

import React, { useState } from "react";

interface HiringStage {
  step: string;
  title: string;
  description: string;
}

const HIRING_STAGES: HiringStage[] = [
  {
    step: "1",
    title: "Apply",
    description: "Shown when Recruiting approves current stages.",
  },
  {
    step: "2",
    title: "Review",
    description: "Shown when Recruiting approves current stages.",
  },
  {
    step: "3",
    title: "Conversation",
    description: "Shown when Recruiting approves current stages.",
  },
  {
    step: "4",
    title: "Assessment",
    description: "Shown when Recruiting approves current stages.",
  },
  {
    step: "5",
    title: "Decision",
    description: "Shown when Recruiting approves current stages.",
  },
];

export default function HiringProcessSection() {
  const [activePreview, setActivePreview] = useState<
    "not-published" | "approved-stages"
  >("not-published");

  return (
    <section
      id="hiring-process"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                HOW HIRING WORKS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08] max-w-2xl">
              Stages appear <span className="text-[#0E5A44]">only when</span>{" "}
              <br />
              <span className="text-[#0E5A44]">Recruiting approves them.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed lg:text-right">
              No timeline is promised unless a controlled recruiting source
              establishes it. Preview the two states:
            </p>

            {/* Toggle State Pills */}
            <div className="inline-flex items-center p-1 rounded-xl bg-[#F6F4EF] border border-black/10">
              <button
                type="button"
                onClick={() => setActivePreview("not-published")}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activePreview === "not-published"
                    ? "bg-white text-[#111827] shadow-2xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Not yet published
              </button>
              <button
                type="button"
                onClick={() => setActivePreview("approved-stages")}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activePreview === "approved-stages"
                    ? "bg-white text-[#111827] shadow-2xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Approved stages
              </button>
            </div>
          </div>
        </div>

        {/* 5-Column Stages Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {HIRING_STAGES.map((stage, idx) => {
            const isApproved = activePreview === "approved-stages";

            return (
              <div
                key={idx}
                className="bg-white rounded-[24px] p-6 border border-dashed border-black/20 shadow-[0_4px_12px_#0000000D] flex flex-col justify-between gap-6 transition-all"
              >
                {/* Top Step Number Badge & Status Pill */}
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center font-mono text-xs font-bold text-[#111827]">
                    {stage.step}
                  </div>

                  <span
                    className={`text-[10px] font-mono font-medium px-2.5 py-1 rounded-full border transition-colors ${
                      isApproved
                        ? "bg-[#E1EDE8] text-[#0E5A44] border-[#0E5A44]/20"
                        : "bg-gray-50 text-gray-500 border-black/10"
                    }`}
                  >
                    {isApproved ? "Approved" : "Not published"}
                  </span>
                </div>

                {/* Bottom Title & Description */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-[#111827]">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
                    {stage.description}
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
