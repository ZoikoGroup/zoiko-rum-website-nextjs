"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ChainStep {
  number: string;
  title: string;
  question: string;
  ruleTag: string;
  ruleStatement: string;
}

const CHAIN_STEPS: ChainStep[] = [
  {
    number: "01",
    title: "Source domain",
    question: "Where did this fact or event originate?",
    ruleTag: "Rule",
    ruleStatement: "The source owner remains authoritative.",
  },
  {
    number: "02",
    title: "Object / version",
    question: "Which exact contract, SOW, policy or profile?",
    ruleTag: "Rule",
    ruleStatement: "Every change creates a discrete, versioned artifact.",
  },
  {
    number: "03",
    title: "Actor",
    question: "Who or what performed the action?",
    ruleTag: "Rule",
    ruleStatement:
      "Actions must map to a authenticated identity or system worker.",
  },
  {
    number: "04",
    title: "Authority / context",
    question: "Under what role, delegation or policy?",
    ruleTag: "Rule",
    ruleStatement: "Execution requires verifiable permission scope at runtime.",
  },
  {
    number: "05",
    title: "Action / change",
    question: "What happened or changed?",
    ruleTag: "Rule",
    ruleStatement: "State mutations must be explicitly logged and diffed.",
  },
  {
    number: "06",
    title: "Time / currentness",
    question: "When, effective when, current as of?",
    ruleTag: "Rule",
    ruleStatement: "Temporal validity windows prevent reliance on stale data.",
  },
  {
    number: "07",
    title: "Result / reference",
    question: "What source state followed?",
    ruleTag: "Rule",
    ruleStatement: "Downstream outcomes retain linkable hash references.",
  },
];

export default function TheEvidenceChainSection() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activeStep = CHAIN_STEPS[activeStepIndex];

  return (
    <section
      id="the-evidence-chain"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              THE EVIDENCE CHAIN
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-3">
            Seven questions, <span className="text-[#0E5A44]">one</span> <br />
            <span className="text-[#0E5A44]">connected record.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#6B7280] font-mono leading-relaxed">
            Source · object/version · actor · authority/context · action/change
            · time/currentness · resulting source state.
          </p>
        </div>

        {/* 7-Step Chevron Breadcrumb Progress Bar */}
        <div className="w-full overflow-x-auto no-scrollbar pb-2">
          <div className="flex items-center min-w-[900px] border border-black/10 rounded-2xl overflow-hidden bg-[#F7F5F0]">
            {CHAIN_STEPS.map((step, idx) => {
              const isActive = activeStepIndex === idx;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex-1 relative p-4 flex flex-col gap-1 text-left transition-all cursor-pointer border-r last:border-r-0 border-black/10 ${
                    isActive
                      ? "bg-[#E6F4F1] text-[#111827]"
                      : "bg-white hover:bg-black/5 text-[#4B5563]"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-bold tracking-widest ${
                      isActive ? "text-[#0E5A44]" : "text-gray-400"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="text-xs font-bold leading-tight line-clamp-1">
                    {step.title}
                  </span>
                  <span className="text-[11px] text-gray-500 font-normal leading-tight line-clamp-2">
                    {step.question}
                  </span>

                  {/* Active Indicator Bar at Bottom */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0E5A44]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Detail Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4">
          {/* Left Column: Feature Image Container using /images/audit/2.png */}
          <div className="lg:col-span-5 relative min-h-[250px] rounded-[32px] overflow-hidden">
            <Image
              src="/images/audit/2.png"
              alt="Auditor analyzing connected evidence records"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Right Column: Step Detail & Rule Banner */}
          <div className="lg:col-span-7 flex flex-col gap-6 justify-center">
            {/* Step Heading */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-[1.5px] bg-[#0E5A44]" />
                <span className="font-mono text-xs font-bold text-[#0E5A44]">
                  {activeStep.number} · {activeStep.title.toUpperCase()}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
                {activeStep.question}
              </h3>
            </div>

            {/* Rule Callout Banner */}
            <div className="bg-[#FEF3C7]/70 rounded-2xl p-6 border border-amber-200/80 flex flex-col gap-2">
              <span className="font-mono text-xs font-bold text-amber-900">
                {activeStep.ruleTag} ·
              </span>
              <p className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
                {activeStep.ruleStatement}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
