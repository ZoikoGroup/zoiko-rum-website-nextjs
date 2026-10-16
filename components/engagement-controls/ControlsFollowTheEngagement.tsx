"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function ControlsFollowTheEngagement() {
  const [activeStage, setActiveStage] = useState(3);

  const stages = [
    {
      id: 1,
      name: "Proposal & invitation",
      controlsThatMatter:
        "Eligibility and compliance pre-screening before formal initiation.",
      guardrail: "Unverified participants cannot receive binding SOW terms.",
    },
    {
      id: 2,
      name: "Contract & SOW",
      controlsThatMatter:
        "Version tracking, scope definition, and structural clause governance.",
      guardrail:
        "Material contract updates invalidate unapproved downstream steps.",
    },
    {
      id: 3,
      name: "Approvals",
      controlsThatMatter:
        "Policy results can require approval; decisions are bound to the exact version.",
      guardrail: "Only authoritative policy evaluation sets a requirement.",
    },
    {
      id: 4,
      name: "Milestones",
      controlsThatMatter:
        "Deliverable verification, evidence submission, and formal acceptance criteria.",
      guardrail:
        "Acceptance requires explicit authority and clear evidence ties.",
    },
    {
      id: 5,
      name: "Payment",
      controlsThatMatter:
        "Payment release prerequisites and escrow/hold validation.",
      guardrail:
        "Financial actions execute only when all prior stage controls are satisfied.",
    },
    {
      id: 6,
      name: "Records",
      controlsThatMatter:
        "Immutable audit log retention and cross-engagement reporting exports.",
      guardrail:
        "Decision evidence and activity trails cannot be altered or purged.",
    },
  ];

  const currentStageData =
    stages.find((s) => s.id === activeStage) || stages[2];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              LIFECYCLE PLACEMENT
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Controls follow the engagement —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              stage by stage.
            </span>
          </h1>
        </div>

        {/* Lifecycle Stage Stepper Line */}
        <div className="w-full mb-12 overflow-x-auto pb-4">
          <div className="min-w-[700px] flex items-center justify-between relative">
            {/* Horizontal Connecting Line */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#E6E2D8] -translate-y-1/2 z-0" />

            {stages.map((stage) => {
              const isActive = stage.id === activeStage;
              const isPast = stage.id < activeStage;

              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(stage.id)}
                  className="relative z-10 flex flex-col items-center group cursor-pointer"
                >
                  {/* Stage Pill / Circle */}
                  {isPast ? (
                    <div className="bg-[#EAF2F0] border border-[#C5DFDC] rounded-full px-6 py-2.5 flex items-center justify-center gap-2 shadow-xs transition-all">
                      <span className="w-6 h-6 rounded-full border border-[#0A6660]/30 flex items-center justify-center text-xs font-medium text-[#0A6660]">
                        {stage.id}
                      </span>
                      <span className="text-xs font-semibold text-[#0A6660] whitespace-nowrap">
                        {stage.name}
                      </span>
                    </div>
                  ) : isActive ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-[#0A6660] text-white flex items-center justify-center text-xs font-semibold shadow-md border-2 border-white">
                        {stage.id}
                      </div>
                      <span className="text-xs font-semibold text-[#1A1A1A] whitespace-nowrap">
                        {stage.name}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-white border border-[#E6E2D8] text-[#777777] flex items-center justify-center text-xs font-medium group-hover:border-[#0A6660] transition-colors">
                        {stage.id}
                      </div>
                      <span className="text-xs font-medium text-[#777777] group-hover:text-[#1A1A1A] transition-colors whitespace-nowrap">
                        {stage.name}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Card: Image + Stage Detail */}
        <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch w-full">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 relative min-h-[340px] bg-neutral-100 border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
            <Image
              src="/images/eng/10.png"
              alt="Lifecycle placement stage detail"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Active Stage Details */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center gap-8">
            <div>
              {/* Stage Identifier Tag */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-4 h-[1px] bg-[#0A6660]"></span>
                <span className="font-mono text-[10px] font-semibold text-[#0A6660] tracking-widest uppercase">
                  STAGE 0{currentStageData.id}
                </span>
              </div>

              {/* Stage Title */}
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
                {currentStageData.name}
              </h3>
            </div>

            {/* Controls That Matter Here */}
            <div className="flex flex-col gap-2 pt-6 border-t border-[#F2EFE9]">
              <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                CONTROLS THAT MATTER HERE
              </span>
              <p className="text-xs sm:text-sm font-mono text-[#333333] tracking-tight uppercase leading-relaxed">
                {currentStageData.controlsThatMatter}
              </p>
            </div>

            {/* Guardrail */}
            <div className="flex flex-col gap-2 pt-6 border-t border-[#F2EFE9]">
              <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                GUARDRAIL
              </span>
              <p className="text-xs sm:text-sm font-mono text-[#333333] tracking-tight uppercase leading-relaxed">
                {currentStageData.guardrail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
