"use client";

import React, { useState } from "react";
import Image from "next/image";

interface LifecycleStage {
  number: string;
  stepIndex: number;
  label: string;
  question: string;
  likelyOwner: string;
  imageSrc: string;
  imageAlt: string;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    number: "01",
    stepIndex: 1,
    label: "Discover / evaluate",
    question: '"What trust and eligibility information is relevant?"',
    likelyOwner: "Marketplace / Professional Verification",
    imageSrc: "/images/gov/10.png",
    imageAlt:
      "Professional discovering and evaluating trust eligibility criteria",
  },
  {
    number: "02",
    stepIndex: 2,
    label: "Define",
    question: '"What rules, scope and deliverables govern this engagement?"',
    likelyOwner: "Engaging Buyer & Professional / Organization Policy",
    imageSrc: "/images/gov/11.png",
    imageAlt: "Team defining engagement parameters and deliverables",
  },
  {
    number: "03",
    stepIndex: 3,
    label: "Approve / contract",
    question:
      '"Who holds formal authorization authority to bind this agreement?"',
    likelyOwner: "Designated Approver / Legal Authority",
    imageSrc: "/images/gov/12.png",
    imageAlt: "Legal authority reviewing and approving engagement terms",
  },
  {
    number: "04",
    stepIndex: 4,
    label: "Fund / begin",
    question:
      '"Are funding conditions and initial milestones satisfied to commence?"',
    likelyOwner: "Commercial / Payment Escrow Controller",
    imageSrc: "/images/gov/13.png",
    imageAlt: "Escrow officer verifying funding release conditions",
  },
  {
    number: "05",
    stepIndex: 5,
    label: "Deliver / accept",
    question: '"Does the submitted evidence meet acceptance criteria?"',
    likelyOwner: "Buyer Reviewer / Quality Acceptance Lead",
    imageSrc: "/images/gov/14.png",
    imageAlt:
      "Quality assurance lead evaluating delivered work against evidence",
  },
  {
    number: "06",
    stepIndex: 6,
    label: "Change / exception",
    question: '"How are scope variations or policy overrides processed?"',
    likelyOwner: "Governance Oversight / Governance Authority",
    imageSrc: "/images/gov/15.png",
    imageAlt: "Governance lead handling change exceptions and policy overrides",
  },
  {
    number: "07",
    stepIndex: 7,
    label: "Complete / retain",
    question: '"Are all audit records archived according to retention policy?"',
    likelyOwner: "Records Registry / Immutable Audit Ledger",
    imageSrc: "/images/gov/16.png",
    imageAlt: "Compliance officer sealing completed engagement audit records",
  },
];

export default function EngagementLifecycleHandoffsSection() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const activeStage =
    LIFECYCLE_STAGES.find((s) => s.stepIndex === activeStep) ||
    LIFECYCLE_STAGES[0];

  return (
    <section
      id="engagement-lifecycle-handoffs"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                ENGAGEMENT LIFECYCLE HANDOFFS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              When governance <br />
              questions arise — <span className="text-[#0E5A44]">and</span>{" "}
              <br />
              <span className="text-[#0E5A44]">who owns the answer.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-xs leading-relaxed lg:text-right">
            An illustrative lifecycle. Not every service category, buyer or
            jurisdiction follows an identical workflow.
          </p>
        </div>

        {/* Timeline Stepper Component */}
        <div className="relative w-full py-4 overflow-x-auto no-scrollbar">
          <div className="min-w-[768px] relative flex items-center justify-between px-6">
            {/* Connecting Horizontal Line */}
            <div className="absolute left-10 right-10 top-1/2 -translate-y-4/1 h-[1.5px] bg-black/15 z-0" />

            {/* Stepper Nodes */}
            {LIFECYCLE_STAGES.map((stage) => {
              const isActive = activeStep === stage.stepIndex;

              return (
                <div
                  key={stage.number}
                  onClick={() => setActiveStep(stage.stepIndex)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group"
                >
                  {/* Circular Node */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[#0E5A44] text-white ring-4 ring-[#0E5A44]/20 scale-110 shadow-md"
                        : "bg-white border border-black/20 text-[#4B5563] hover:border-[#0E5A44] hover:text-[#0E5A44]"
                    }`}
                  >
                    {stage.number}
                  </div>

                  {/* Stage Label Below Circle */}
                  <span
                    className={`mt-3 text-[11px] font-mono font-medium text-center max-w-[90px] leading-tight transition-colors ${
                      isActive
                        ? "text-[#0E5A44] font-bold"
                        : "text-[#4B5563] group-hover:text-[#111827]"
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stage Content Card */}
        <div className="bg-white rounded-[32px] border border-black/10 shadow-[0_4px_20px_#0000001A] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
          {/* Left Side: Photo Container */}
          <div className="md:col-span-6 relative min-h-[280px] md:min-h-full bg-gray-900">
            <Image
              src="/images/gov/10.png"
              alt={activeStage.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-opacity duration-300"
              priority
            />
          </div>

          {/* Right Side: Stage Info */}
          <div className="md:col-span-6 p-8 sm:p-12 flex flex-col justify-center gap-6 bg-white">
            <div className="flex items-center gap-2">
              <span className="w-3 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-[11px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                STAGE {activeStage.stepIndex} OF 7
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
              {activeStage.label}
            </h3>

            <p className="text-sm sm:text-base text-[#111827] font-medium leading-relaxed italic">
              {activeStage.question}
            </p>

            {/* Likely Owner Pill Box */}
            <div className="mt-2 bg-[#E6F4F1] rounded-2xl p-4 border border-[#34D1BF]/30">
              <span className="text-xs text-[#0E5A44] font-medium leading-relaxed block">
                <strong className="font-bold">Likely owner / handoff - </strong>
                {activeStage.likelyOwner}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
