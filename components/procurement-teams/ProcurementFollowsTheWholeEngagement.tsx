"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function ProcurementFollowsTheWholeEngagement() {
  const [activeStage, setActiveStage] = useState(3);

  const stages = [
    {
      id: 1,
      name: "Define need",
      title: "Define need",
      description:
        "Establish internal scope, requirements, and procurement objectives.",
      authoritativeHandoff: "Internal stakeholder requirements + SOW drafting.",
    },
    {
      id: 2,
      name: "Source",
      title: "Source",
      description:
        "Discover and evaluate external professional expertise through marketplace access.",
      authoritativeHandoff: "Marketplace discovery + Professional shortlist.",
    },
    {
      id: 3,
      name: "Qualify",
      title: "Qualify",
      description:
        "Review explicit verification/eligibility and policy requirements.",
      authoritativeHandoff: "Trust & Verification + Policy Engine.",
    },
    {
      id: 4,
      name: "Authorize",
      title: "Authorize",
      description:
        "Route consequential decisions and approvals to authorized roles.",
      authoritativeHandoff: "Approval Workflows + Decision packets.",
    },
    {
      id: 5,
      name: "Contract",
      title: "Contract",
      description:
        "Establish governing SOW version, clauses, and structural agreements.",
      authoritativeHandoff: "Contracts / SOW version repository.",
    },
    {
      id: 6,
      name: "Govern delivery",
      title: "Govern delivery",
      description:
        "Track deliverable evidence and milestone acceptance criteria.",
      authoritativeHandoff: "Milestones & Evidence tracking.",
    },
    {
      id: 7,
      name: "Evidence & reuse",
      title: "Evidence & reuse",
      description:
        "Maintain immutable audit records and cross-engagement reporting exports.",
      authoritativeHandoff: "Records & Exports handoff.",
    },
  ];

  const currentStageData =
    stages.find((s) => s.id === activeStage) || stages[2];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                GOVERNED SOURCING LIFECYCLE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Procurement follows{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                the whole engagement.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Select a stage to see the procurement action and the authoritative
            handoff.
          </p>
        </div>

        {/* Lifecycle Stage Stepper Selector */}
        <div className="w-full mb-12 overflow-x-auto pb-4">
          <div className="min-w-[800px] flex items-center justify-between gap-3">
            {stages.map((stage) => {
              const isActive = stage.id === activeStage;

              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(stage.id)}
                  className={`px-5 py-3 rounded-full flex items-center gap-2.5 transition-all cursor-pointer border ${
                    isActive
                      ? "bg-[#0B0F17] text-white border-[#0B0F17] shadow-md"
                      : "bg-white text-[#555555] border-[#E6E2D8] hover:border-[#0A6660]/40"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                      isActive
                        ? "bg-[#36B3A8] text-[#0B0F17]"
                        : "bg-[#F7F5F0] text-[#777777] border border-[#E6E2D8]"
                    }`}
                  >
                    {stage.id}
                  </span>
                  <span className="text-xs font-semibold whitespace-nowrap">
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Card: Left Details & Right Image */}
        <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch w-full">
          {/* Left Column: Stage Details & Authoritative Handoff Box */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              {/* Stage Identifier Tag */}
              <div className="flex items-center gap-3">
                <span className="w-4 h-[1px] bg-[#0A6660]"></span>
                <span className="font-mono text-[10px] font-semibold text-[#0A6660] tracking-widest uppercase">
                  STAGE 0{currentStageData.id}
                </span>
              </div>

              {/* Stage Title */}
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
                {currentStageData.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                {currentStageData.description}
              </p>
            </div>

            {/* Authoritative Handoff Box */}
            <div className="border border-[#E6E2D8] rounded-2xl p-6 flex flex-col gap-2">
              <span className="font-mono text-[9px] text-[#0A6660] tracking-widest uppercase font-semibold">
                AUTHORITATIVE HANDOFF
              </span>
              <p className="text-xs sm:text-sm text-[#1A1A1A] font-medium leading-relaxed">
                {currentStageData.authoritativeHandoff}
              </p>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-5 relative min-h-[340px] bg-neutral-100 border-t lg:border-t-0 lg:border-l border-[#E6E2D8]">
            <Image
              src="/images/pro/6.png"
              alt="Procurement lifecycle stage handoff"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
