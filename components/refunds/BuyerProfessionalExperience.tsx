"use client"
import React, { useState } from "react";
import Image from "next/image";

interface ExperienceStateItem {
  id: string;
  number: string;
  title: string;
  buyerSees: string;
  professionalSees: string;
}

const EXPERIENCE_STATES: ExperienceStateItem[] = [
  {
    id: "request-submitted",
    number: "01",
    title: "Request submitted",
    buyerSees:
      "Scope requested, reason category, current status and next step.",
    professionalSees:
      "Notification, affected scope, current status and permitted response or acknowledgement.",
  },
  {
    id: "impact-preview",
    number: "02",
    title: "Impact preview",
    buyerSees: "Projected impact on remaining scope, milestones and funds.",
    professionalSees: "Scope revision summary and timeline impact.",
  },
  {
    id: "approval-pending",
    number: "03",
    title: "Approval pending",
    buyerSees: "Required role sign-offs and pending authorization status.",
    professionalSees: "Waiting on designated authority approval.",
  },
  {
    id: "refund-approved",
    number: "04",
    title: "Refund approved",
    buyerSees: "Approved refund amount, currency, and execution pathway.",
    professionalSees:
      "Approved financial adjustment notice without private credential access.",
  },
  {
    id: "disputed",
    number: "05",
    title: "Disputed",
    buyerSees:
      "Active dispute flags, evidence repository, and arbitration status.",
    professionalSees: "Frozen scope notice and dispute response options.",
  },
  {
    id: "completed",
    number: "06",
    title: "Completed",
    buyerSees:
      "Final transaction references, audit records, and settlement summaries.",
    professionalSees: "Closed engagement records and final outcome logs.",
  },
] as const;

export default function BuyerProfessionalExperience(): React.JSX.Element {
  const [selectedId, setSelectedId] = useState<string>("request-submitted");
  const activeState =
    EXPERIENCE_STATES.find((s) => s.id === selectedId) || EXPERIENCE_STATES[0];

  return (
    <section
      id="both-sides"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              BUYER & PROFESSIONAL EXPERIENCE
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] max-w-4xl leading-tight">
            Symmetric state.{" "}
            <span className="text-[#0E5A44]">Appropriate privacy.</span>
          </h2>
        </div>

        {/* Main Grid Layout: Left State List, Right Two Perspective Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: State Selector List */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {EXPERIENCE_STATES.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl text-left transition-all duration-200 ${
                    isSelected
                      ? "bg-[#111827] text-white shadow-sm"
                      : "bg-transparent text-[#4B5563] hover:bg-black/[0.03]"
                  }`}
                >
                  <span
                    className={`text-sm sm:text-base font-bold ${isSelected ? "text-white" : "text-[#111827]"}`}
                  >
                    {item.title}
                  </span>
                  <span
                    className={`text-xs font-mono font-bold ${isSelected ? "text-gray-400" : "text-[#9CA3AF]"}`}
                  >
                    {item.number}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Two Side-by-Side Perspective Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Buyer Sees Card */}
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-200">
              <Image
                src="/images/refund/12.png"
                alt="Buyer working on laptop at desk"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-[#FDFBF7]/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-black/5">
                <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono block mb-1.5">
                  BUYER SEES
                </span>
                <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {activeState.buyerSees}
                </p>
              </div>
            </div>

            {/* Professional Sees Card */}
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-200">
              <Image
                src="/images/refund/13.png"
                alt="Professional reviewing terms on laptop in office"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-[#FDFBF7]/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-black/5">
                <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono block mb-1.5">
                  PROFESSIONAL SEES
                </span>
                <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {activeState.professionalSees}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
