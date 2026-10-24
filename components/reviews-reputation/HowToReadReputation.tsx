"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ReputationPart {
  id: string;
  num: string;
  title: string;
  placeholder: string;
  tag: string;
  summaryTitle: string;
  description: string;
}

const REPUTATION_PARTS: ReputationPart[] = [
  {
    id: "value",
    num: "01",
    title: "Value",
    placeholder: "[Value]",
    tag: "VALUE",
    summaryTitle: "The summary value",
    description:
      "Comes only from the authoritative Reviews & Reputation methodology — never a UI-invented average.",
  },
  {
    id: "count",
    num: "02",
    title: "Count",
    placeholder: "[n] reviews",
    tag: "COUNT",
    summaryTitle: "Total reviewed volume",
    description:
      "Represents verified completed engagements recorded through approved ZoikoRum workflows.",
  },
  {
    id: "recency",
    num: "03",
    title: "Recency",
    placeholder: "last [date]",
    tag: "RECENCY",
    summaryTitle: "Latest activity marker",
    description:
      "Shows when the last review was recorded so readers can gauge current performance context.",
  },
  {
    id: "method",
    num: "04",
    title: "Method",
    placeholder: "v[n]",
    tag: "METHOD",
    summaryTitle: "Governing algorithm version",
    description:
      "Indicates the exact scoring calculation and weighting rules applied to this aggregate summary.",
  },
  {
    id: "scope",
    num: "05",
    title: "Scope",
    placeholder: "[subject · context]",
    tag: "SCOPE",
    summaryTitle: "Bound context & subject",
    description:
      "Clarifies the precise practice area, service tier, or entity boundary covered by the rating.",
  },
];

export default function HowToReadReputation() {
  const [selectedId, setSelectedId] = useState<string>("value");

  const activePart =
    REPUTATION_PARTS.find((item) => item.id === selectedId) ||
    REPUTATION_PARTS[0];

  return (
    <section
      id="how-to-read"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                HOW TO READ REPUTATION
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Read the number with <span className="text-[#0E5A44]">the</span>{" "}
              <br />
              <span className="text-[#0E5A44]">method, count and recency.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            If an approved methodology isn&apos;t available, the platform
            doesn&apos;t invent a rating. Select each part of the summary.
          </p>
        </div>

        {/* Master-Detail Interactive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Parts List Box */}
          <div className="lg:col-span-6 bg-white rounded-[28px] border border-black/10 p-6 shadow-[0_4px_12px_#0000001A] flex flex-col gap-3">
            {REPUTATION_PARTS.map((part) => {
              const isSelected = part.id === selectedId;

              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedId(part.id)}
                  className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer flex items-center justify-between gap-4 border ${
                    isSelected
                      ? "bg-[#E8F2EE] border-[#0E5A44] text-[#111827] shadow-2xs"
                      : "bg-white border-black/10 hover:bg-gray-50 text-[#4B5563]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                        isSelected
                          ? "bg-[#0E5A44] text-white"
                          : "bg-black/5 text-[#6B7280]"
                      }`}
                    >
                      {part.num}
                    </span>
                    <span className="text-xs sm:text-sm font-bold">
                      {part.title}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-[#6B7280]">
                    {part.placeholder}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Dark Info Card & Context Image */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Active Details Dark Card */}
            <div className="bg-[#0F151B] rounded-[28px] p-6 text-white border border-white/10 shadow-lg flex flex-col gap-3 transition-all">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase">
                {activePart.tag}
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {activePart.summaryTitle}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                {activePart.description}
              </p>
            </div>

            {/* Context Image Container */}
            <div className="relative w-full aspect-[16/9] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/rev/3.png"
                alt="Professional team evaluating reputation methodology and review metrics together"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
