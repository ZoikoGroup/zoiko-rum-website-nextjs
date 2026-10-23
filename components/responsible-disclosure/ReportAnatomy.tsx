"use client";

import React from "react";
import Image from "next/image";

interface AnatomyStep {
  step: string;
  title: string;
  description: string;
}

const ANATOMY_STEPS: AnatomyStep[] = [
  {
    step: "01",
    title: "Affected asset or feature",
    description: "Routes the report; doesn't imply scope.",
  },
  {
    step: "02",
    title: "Observed behavior",
    description: "A concise factual description.",
  },
  {
    step: "03",
    title: "Expected behavior",
    description: "Optional comparison for reproducibility.",
  },
  {
    step: "04",
    title: "Reproduction steps",
    description: "Minimum safe steps — secrets redacted.",
  },
  {
    step: "05",
    title: "Impact",
    description:
      "Your observed or estimated impact in plain terms. No CVSS required.",
  },
  {
    step: "06",
    title: "Environment / version",
    description: "Only relevant context you know.",
  },
  {
    step: "07",
    title: "Evidence references",
    description:
      "Prefer links to safe evidence you control, or an approved upload.",
  },
  {
    step: "08",
    title: "Contact / follow-up",
    description: "Only as the policy requires — no hidden marketing use.",
  },
] as const;

const DO_NOT_SEND_ITEMS: string[] = [
  "Passwords or authentication secrets",
  "Private keys",
  "Full payment credentials",
  "Unnecessary identity documents",
  "Unrelated customer data",
  "Proof gained by expanding access beyond the minimum",
];

export default function ReportAnatomy() {
  return (
    <section
      id="report-anatomy"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              REPORT ANATOMY
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Give us enough to investigate <br />
            <span className="text-[#0E5A44]">— not more sensitive</span> <br />
            <span className="text-[#0E5A44]">data than necessary.</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 8 Anatomy Steps (2 Columns Grid) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ANATOMY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-[24px] p-5 sm:p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex items-start gap-4"
              >
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#E1EDE8] text-[#0E5A44] shrink-0">
                  {item.step}
                </span>

                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Dark "DO NOT REQUIRE / DO NOT SEND" Box & Image */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Dark Prohibition Card */}
            <div className="bg-[#0F151B] rounded-[28px] p-6 text-white border border-white/10 shadow-lg flex flex-col gap-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase">
                DO NOT REQUIRE · DO NOT SEND
              </span>

              <ul className="flex flex-col gap-2.5">
                {DO_NOT_SEND_ITEMS.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed font-normal"
                  >
                    <span className="text-red-400 font-mono font-bold shrink-0">
                      ×
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Context Image Card */}
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/res/6.png"
                alt="Security response team reviewing report anatomy details together"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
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
