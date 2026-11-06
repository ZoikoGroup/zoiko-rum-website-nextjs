"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  Clock,
  AlertTriangle,
  Ban,
  ShieldAlert,
  FileText,
  HelpCircle,
} from "lucide-react";

interface CorrectionState {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const CORRECTION_STATES: CorrectionState[] = [
  {
    id: "current",
    label: "Current",
    title: "Current",
    description: "The source record is current as of the shown time.",
    icon: <Check className="w-4 h-4 text-[#0E5A44]" />,
  },
  {
    id: "superseded",
    label: "Superseded",
    title: "Superseded",
    description:
      "Prior version replaced by a newer authoritative version; preserved for historical audit.",
    icon: <Clock className="w-4 h-4 text-amber-700" />,
  },
  {
    id: "corrected",
    label: "Corrected",
    title: "Corrected",
    description:
      "An explicit correction reference has been applied to adjust previous record errors.",
    icon: <FileText className="w-4 h-4 text-[#0E5A44]" />,
  },
  {
    id: "conflict",
    label: "Conflict",
    title: "Conflict",
    description:
      "Discrepancy detected between multiple source registries requiring authority reconciliation.",
    icon: <AlertTriangle className="w-4 h-4 text-amber-700" />,
  },
  {
    id: "source-unavailable",
    label: "Source unavailable",
    title: "Source unavailable",
    description:
      "Authoritative registry unreachable; status fails safe to non-clearance.",
    icon: <Ban className="w-4 h-4 text-amber-700" />,
  },
  {
    id: "partial-coverage",
    label: "Partial coverage",
    title: "Partial coverage",
    description:
      "Historical record chain contains gaps in non-critical metadata sequence.",
    icon: <HelpCircle className="w-4 h-4 text-gray-600" />,
  },
  {
    id: "no-events",
    label: "No events",
    title: "No events",
    description:
      "No change events recorded within the specified query temporal window.",
    icon: <HelpCircle className="w-4 h-4 text-gray-600" />,
  },
  {
    id: "restricted",
    label: "Restricted",
    title: "Restricted",
    description:
      "Evidence access limited by least-privilege policy without assuming negative state.",
    icon: <ShieldAlert className="w-4 h-4 text-rose-700" />,
  },
];

export default function CurrentnessAndCorrectionsSection() {
  const [activeStateId, setActiveStateId] = useState<string>("current");

  const currentState =
    CORRECTION_STATES.find((s) => s.id === activeStateId) ||
    CORRECTION_STATES[0];

  return (
    <section
      id="currentness-and-corrections"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              CURRENTNESS & CORRECTIONS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            History is corrected openly <br />
            <span className="text-[#0E5A44]">— never silently rewritten.</span>
          </h2>
        </div>

        {/* Main Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Interactive Cards & State Switcher */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* 3-Step Horizon Card Sequence */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-black/10 rounded-2xl overflow-hidden bg-white shadow-[0_4px_16px_#0000000A]">
              {/* V1 - Superseded */}
              <div className="p-4 border-b sm:border-b-0 sm:border-r border-black/10 flex flex-col gap-1.5 opacity-60">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-gray-500 uppercase">
                    V1 · SUPERSEDED
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#111827] line-through">
                  [SOW version 1]
                </h4>
                <span className="font-mono text-[11px] text-gray-400">
                  Recorded [time]
                </span>
              </div>

              {/* V2 - Corrected */}
              <div className="p-4 border-b sm:border-b-0 sm:border-r border-black/10 flex flex-col gap-1.5 opacity-60">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-gray-500 uppercase">
                    V2 · CORRECTED
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#111827] line-through">
                  [SOW version 2]
                </h4>
                <span className="font-mono text-[11px] text-gray-400">
                  Correction ref · [id]
                </span>
              </div>

              {/* V3 - Current */}
              <div className="p-4 bg-[#E6F4F1] border-2 border-[#0E5A44] rounded-r-2xl flex flex-col gap-1.5 relative">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#0E5A44] uppercase">
                    V3 · CURRENT
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#111827]">
                  [SOW version 3]
                </h4>
                <span className="font-mono text-[11px] text-[#0E5A44]">
                  Effective [time]
                </span>
              </div>
            </div>

            {/* State Filter Buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              {CORRECTION_STATES.map((state) => {
                const isActive = activeStateId === state.id;

                return (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => setActiveStateId(state.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer border ${
                      isActive
                        ? "bg-[#111827] border-[#111827] text-white font-semibold shadow-xs"
                        : "bg-white border-black/15 text-[#4B5563] hover:border-black/30 hover:text-[#111827]"
                    }`}
                  >
                    {state.label}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Active State Box */}
            <div className="bg-[#E6F4F1] rounded-2xl p-6 border border-[#34D1BF]/30 flex flex-col gap-2 transition-all">
              <div className="flex items-center gap-2">
                {currentState.icon}
                <h3 className="text-sm font-bold text-[#0E5A44]">
                  {currentState.title}
                </h3>
                <span className="text-xs text-[#0E5A44] font-normal leading-relaxed">
                  {currentState.description}
                </span>
              </div>
            </div>

            {/* Time Semantics Callout Banner */}
            <div className="bg-[#FEF3C7]/70 rounded-2xl p-4 border border-amber-200/80 flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-amber-900 shrink-0">
                Time semantics ·
              </span>
              <p className="text-xs text-amber-950 font-normal leading-relaxed">
                Recorded time and effective state are shown separately, with
                clear timezone semantics.
              </p>
            </div>
          </div>

          {/* Right Column: Feature Image Container using /images/audit/11.png */}
          <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[440px] rounded-[32px] overflow-hidden">
            <Image
              src="/images/audit/11.png"
              alt="Executive analyzing audit trail history and correction records"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
