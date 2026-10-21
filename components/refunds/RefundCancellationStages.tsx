"use client"
import React, { useState } from "react";
import Image from "next/image";

interface StageItem {
  id: number;
  title: string;
  stageLabel: string;
  whatHappens: string;
  productSurface: string;
  imageSrc: string;
  imageAlt: string;
}

const STAGES: StageItem[] = [
  {
    id: 1,
    title: "Request the change",
    stageLabel: "STAGE 0 1",
    whatHappens: "SUBMIT CHANGE REQUEST FOR CONTRACT, SCOPE, OR MILESTONE.",
    productSurface: "REQUEST SUBMISSION",
    imageSrc: "/images/refund/10.png",
    imageAlt: "Business professionals shaking hands over contract",
  },
  {
    id: 2,
    title: "Evaluate current state",
    stageLabel: "STAGE 0 2",
    whatHappens:
      "REVIEW ACTIVE DELIVERABLES, COMMITTED FUNDS, AND GOVERNING VERSIONS.",
    productSurface: "CURRENT STATE EVALUATION",
    imageSrc: "/images/refund/10.png",
    imageAlt: "Business professionals reviewing agreement status",
  },
  {
    id: 3,
    title: "Review the impact",
    stageLabel: "STAGE 0 3",
    whatHappens:
      "SEE WHAT WOULD CHANGE BEFORE COMMITTING: OBLIGATIONS, MILESTONES, MONEY, PAYOUT AND RECORD EFFECTS.",
    productSurface: "IMPACT PREVIEW",
    imageSrc: "/images/refund/10.png",
    imageAlt: "Business professionals reviewing impact terms",
  },
  {
    id: 4,
    title: "Complete required authority",
    stageLabel: "STAGE 0 4",
    whatHappens:
      "OBTAIN AUTHORIZED APPROVAL FROM THE GOVERNING ROLE OR BUDGET OWNER.",
    productSurface: "AUTHORITY & APPROVAL GATE",
    imageSrc: "/images/refund/10.png",
    imageAlt: "Professionals completing authority signoff",
  },
  {
    id: 5,
    title: "Execute approved actions",
    stageLabel: "STAGE 0 5",
    whatHappens: "TRIGGER APPROVED PAYMENT, CANCELLATION, OR REFUND PATHWAYS.",
    productSurface: "EXECUTION & SETTLEMENT",
    imageSrc: "/images/refund/10.png",
    imageAlt: "Professionals executing payment action",
  },
  {
    id: 6,
    title: "Retain the record",
    stageLabel: "STAGE 0 6",
    whatHappens:
      "SAVE PERMANENT AUDIT TRAILS AND HISTORICAL LEDGER REFERENCES.",
    productSurface: "EVIDENCE & AUDIT TRAIL",
    imageSrc: "/images/refund/10.png",
    imageAlt: "Professionals reviewing saved audit records",
  },
] as const;

export default function RefundCancellationStages(): React.JSX.Element {
  const [activeStageId, setActiveStageId] = useState<number>(3);
  const currentStage = STAGES.find((s) => s.id === activeStageId) || STAGES[2];

  return (
    <section
      id="how-it-works"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            {/* Subtitle / Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                HOW REFUND & CANCELLATION WORKS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight">
              Six governed stages.{" "}
              <span className="text-[#0E5A44]">No surprises.</span>
            </h2>
          </div>

          {/* Action Button */}
          <a
            href="#"
            className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs shrink-0"
          >
            Start a request
          </a>
        </div>

        {/* Stages Timeline Bar */}
        <div className="hidden lg:grid grid-cols-6 gap-4 mb-12 relative items-center">
          {STAGES.map((stage) => {
            const isSelected = stage.id === activeStageId;
            const isCompleted = stage.id < activeStageId;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`group flex flex-col items-center text-center p-4 rounded-2xl transition-all duration-200 border ${
                  isSelected
                    ? "bg-[#E1EDE8] border-[#0E5A44]/30 shadow-xs"
                    : isCompleted
                      ? "bg-white border-black/10"
                      : "bg-white border-black/10"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs mb-3 transition-colors ${
                    isSelected
                      ? "bg-[#0E5A44] text-white"
                      : isCompleted
                        ? "bg-[#0E5A44] text-white"
                        : "bg-white border border-black/20 text-[#6B7280]"
                  }`}
                >
                  {stage.id}
                </div>
                <span
                  className={`text-xs font-bold leading-snug ${isSelected ? "text-[#0E5A44]" : "text-[#374151]"}`}
                >
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Stages Selector */}
        <div className="flex lg:hidden overflow-x-auto gap-3 pb-4 mb-8 scrollbar-none">
          {STAGES.map((stage) => {
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold shrink-0 border ${
                  isSelected
                    ? "bg-[#0E5A44] text-white border-[#0E5A44]"
                    : "bg-white text-[#374151] border-black/15"
                }`}
              >
                <span>{stage.id}</span>
                <span>{stage.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Card Container */}
        <div className="bg-white rounded-3xl border border-black/10 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 relative w-full min-h-[320px] lg:min-h-[380px] bg-gray-100">
            <Image
              src={currentStage.imageSrc}
              alt={currentStage.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          {/* Right Column: Stage Details */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            {/* Stage Label Kicker */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-[10px] font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                {currentStage.stageLabel}
              </span>
            </div>

            {/* Stage Title */}
            <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-8 pb-6 border-b border-black/10">
              {currentStage.title}
            </h3>

            {/* What Happens Section */}
            <div className="mb-8">
              <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                WHAT HAPPENS
              </span>
              <p className="text-xs sm:text-sm font-semibold text-[#111827] font-mono leading-relaxed">
                {currentStage.whatHappens}
              </p>
            </div>

            {/* Product Surface Section */}
            <div>
              <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                PRODUCT SURFACE
              </span>
              <p className="text-xs sm:text-sm font-semibold text-[#111827] font-mono leading-relaxed">
                {currentStage.productSurface}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
