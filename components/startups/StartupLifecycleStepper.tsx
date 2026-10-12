"use client";

import React, { useState } from "react";
import Image from "next/image";

interface StageInfo {
  step: number;
  label: string;
  title: string;
  description: string;
  you: string;
  supports: string;
  sourceOfTruth: string;
}

const STAGES: StageInfo[] = [
  {
    step: 1,
    label: "Define need",
    title: "Define need",
    description:
      "Start with the outcome, not a job title. Describe what success looks like and what must be delivered, then decide who can see it.",
    you: "State the outcome or the specialist gap.",
    supports:
      "A structured need composer suggests categories and capabilities for you to review.",
    sourceOfTruth: "You, through the requirement brief.",
  },
  {
    step: 2,
    label: "Find",
    title: "Find vetted expertise",
    description:
      "Browse supported categories or discover verified professionals and specialist advisory firms across target markets.",
    you: "Search, filter by geography or outcome, or review incoming proposals to your posted brief.",
    supports:
      "Organizes results by verified capability and availability; never silently rejects or assigns a hidden fit score.",
    sourceOfTruth: "Authoritative marketplace directory and professional verification records.",
  },
  {
    step: 3,
    label: "Evaluate",
    title: "Evaluate & compare trust",
    description:
      "Compare what was actually checked, inspect licenses and credentials, and compare proposals side by side with zero guesswork.",
    you: "Inspect source-backed verification facts, compare scope and fee structures, and shortlist finalists.",
    supports:
      "Surfaces explicit credentials, licenses, insurance, and past completed platform history.",
    sourceOfTruth: "Verification detail record and structured proposals.",
  },
  {
    step: 4,
    label: "Engage",
    title: "Propose, scope & contract",
    description:
      "Move from proposal to scope, milestone agreements and binding contracts with immutable versioning.",
    you: "Confirm deliverables, payment milestones, exclusions and terms.",
    supports:
      "Generates clear, governed contracts and connects funding protection where supported.",
    sourceOfTruth: "Executed agreement and version-controlled scope.",
  },
  {
    step: 5,
    label: "Deliver",
    title: "Deliver & manage change",
    description:
      "Track milestone progression, review submitted evidence, approve deliverables and manage change requests transparently.",
    you: "Review deliverables against acceptance criteria and decide on proposed scope adjustments.",
    supports:
      "Enforces transparent milestone release conditions; freezes payments when changes are pending.",
    sourceOfTruth: "Milestone status register and approved change orders.",
  },
  {
    step: 6,
    label: "Repeat or scale",
    title: "Repeat, learn or scale",
    description:
      "Retain complete engagement history, adapt reusable briefs, or transition seamlessly to team or enterprise governance.",
    you: "Close the engagement, retain records for investor data rooms, or adapt the brief for next time.",
    supports:
      "Maintains immutable audit records and provides clear growth paths into For Teams or For Enterprises.",
    sourceOfTruth: "Completed engagement ledger and archived artifacts.",
  },
];

export default function StartupLifecycleStepper() {
  const [activeStep, setActiveStep] = useState(1);
  const currentStage = STAGES.find((s) => s.step === activeStep) || STAGES[0];

  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
            How ZoikoRum works for startups
          </span>
        </div>

        {/* Heading & Lede */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-3">
            From a defined need to a completed engagement.
          </h2>
          <p className="text-[#56636B] text-base md:text-lg leading-relaxed font-normal">
            Select a stage to see what you do, what ZoikoRum supports and which part of the platform keeps the authoritative record.
          </p>
        </div>

        {/* Stepper Navigation Bar with Centered Connecting Line */}
        <div className="relative mb-12">
          {/* Subtle horizontal track line running behind the dots */}
          <div className="hidden sm:block absolute top-[22px] left-[5%] right-[5%] h-[1px] bg-[#CDD3CC] z-0" />

          <div className="relative z-10 grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-2">
            {STAGES.map((s) => {
              const isActive = s.step === activeStep;
              return (
                <button
                  key={s.step}
                  onClick={() => setActiveStep(s.step)}
                  className="flex flex-col items-center text-center group cursor-pointer transition-transform hover:-translate-y-0.5"
                >
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-[#0B6657] text-white shadow-sm ring-4 ring-[#0B6657]/15"
                        : "bg-white border border-[#CDD3CC] text-[#10212B] group-hover:border-[#0B6657]"
                    }`}
                  >
                    {s.step}
                  </span>
                  <span
                    className={`mt-2.5 text-xs sm:text-[13px] tracking-tight transition-colors ${
                      isActive
                        ? "text-[#0B6657] font-semibold"
                        : "text-[#10212B] font-medium group-hover:text-[#0B6657]"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Card: 2-Column Layout */}
        <div className="rounded-3xl bg-white border border-gray-200/90 p-8 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Stage Intro */}
            <div className="lg:col-span-5 flex flex-col justify-start">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="w-5 h-[2px] bg-[#0B6657]" />
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#0B6657]">
                  Stage {currentStage.step} of 6
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#10212B] tracking-tight mb-3">
                {currentStage.title}
              </h3>
              <p className="text-[#56636B] text-sm sm:text-[15px] leading-relaxed font-normal">
                {currentStage.description}
              </p>
            </div>

            {/* Right Column: 3 Vertical Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* Pillar 1: You */}
              <div className="flex flex-col p-5 rounded-2xl bg-[#F3F4F0] border border-transparent hover:border-gray-200/80 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#0B6657] flex items-center justify-center mb-4 shadow-2xs">
                  <Image
                    src="/images/startups/stage-icon-you.svg"
                    alt="You"
                    width={20}
                    height={20}
                    className="w-5 h-5 text-white"
                  />
                </div>
                <h4 className="text-sm font-bold text-[#0B6657] mb-1.5">
                  You
                </h4>
                <p className="text-xs sm:text-[13px] text-[#10212B] leading-relaxed font-normal">
                  {currentStage.you}
                </p>
              </div>

              {/* Pillar 2: ZoikoRum supports */}
              <div className="flex flex-col p-5 rounded-2xl bg-[#F3F4F0] border border-transparent hover:border-gray-200/80 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#0B6657] flex items-center justify-center mb-4 shadow-2xs">
                  <Image
                    src="/images/startups/stage-icon-supports.svg"
                    alt="ZoikoRum supports"
                    width={20}
                    height={20}
                    className="w-5 h-5 text-white"
                  />
                </div>
                <h4 className="text-sm font-bold text-[#0B6657] mb-1.5">
                  ZoikoRum supports
                </h4>
                <p className="text-xs sm:text-[13px] text-[#10212B] leading-relaxed font-normal">
                  {currentStage.supports}
                </p>
              </div>

              {/* Pillar 3: Source of truth */}
              <div className="flex flex-col p-5 rounded-2xl bg-[#F3F4F0] border border-transparent hover:border-gray-200/80 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#0B6657] flex items-center justify-center mb-4 shadow-2xs">
                  <Image
                    src="/images/startups/stage-icon-source.svg"
                    alt="Source of truth"
                    width={20}
                    height={20}
                    className="w-5 h-5 text-white"
                  />
                </div>
                <h4 className="text-sm font-bold text-[#0B6657] mb-1.5">
                  Source of truth
                </h4>
                <p className="text-xs sm:text-[13px] text-[#10212B] leading-relaxed font-normal">
                  {currentStage.sourceOfTruth}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
