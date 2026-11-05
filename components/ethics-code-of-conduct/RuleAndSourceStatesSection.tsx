"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  AlertTriangle,
  Clock,
  ShieldAlert,
  Ban,
  HelpCircle,
  FileText,
  FileCheck,
} from "lucide-react";

interface RuleState {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const RULE_STATES: RuleState[] = [
  {
    id: "current-principle",
    label: "Current principle",
    title: "Current principle",
    description:
      "An approved public governance principle, shown with its owner and source.",
    icon: <Check className="w-4 h-4 text-[#0E5A44]" />,
  },
  {
    id: "current-rule",
    label: "Current rule",
    title: "Current rule",
    description:
      "An active binding rule backed by authoritative domain configuration and scope.",
    icon: <Check className="w-4 h-4 text-[#0E5A44]" />,
  },
  {
    id: "superseded",
    label: "Superseded",
    title: "Superseded",
    description:
      "Prior version replaced by a newer authoritative rule; preserved for historical audit.",
    icon: <Clock className="w-4 h-4 text-amber-700" />,
  },
  {
    id: "draft",
    label: "Draft",
    title: "Draft",
    description:
      "Proposed policy modification under review; carries no current enforcement weight.",
    icon: <FileText className="w-4 h-4 text-gray-600" />,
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
    id: "restricted",
    label: "Restricted",
    title: "Restricted",
    description:
      "Evidence access limited by least-privilege policy without assuming negative state.",
    icon: <ShieldAlert className="w-4 h-4 text-rose-700" />,
  },
  {
    id: "not-applicable",
    label: "Not applicable",
    title: "Not applicable",
    description:
      "Rule does not apply to current jurisdiction, service category, or actor scope.",
    icon: <HelpCircle className="w-4 h-4 text-gray-600" />,
  },
  {
    id: "concern-received",
    label: "Concern received",
    title: "Concern received",
    description:
      "A reported issue is logged with the owning process; not a finding of misconduct.",
    icon: <AlertTriangle className="w-4 h-4 text-amber-700" />,
  },
  {
    id: "outcome-available",
    label: "Outcome available",
    title: "Outcome available",
    description:
      "Authoritative resolution logged by source owner and accessible to authorized actors.",
    icon: <FileCheck className="w-4 h-4 text-[#0E5A44]" />,
  },
];

export default function RuleAndSourceStatesSection() {
  const [activeStateId, setActiveStateId] =
    useState<string>("current-principle");

  const currentState =
    RULE_STATES.find((s) => s.id === activeStateId) || RULE_STATES[0];

  return (
    <section
      id="rule-and-source-states"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              RULE & SOURCE STATES
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            No single green or <br />
            red <span className="text-[#0E5A44]">status for people.</span>
          </h2>
        </div>

        {/* Interactive Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Interactive State Pills & Output Card */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Filter Pills Grid */}
            <div className="flex items-center gap-2 flex-wrap">
              {RULE_STATES.map((state) => {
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

            {/* Dynamic Status Callout Display Box */}
            <div className="bg-[#E6F4F1] rounded-2xl p-6 sm:p-7 border border-[#34D1BF]/30 flex flex-col gap-2 transition-all">
              <div className="flex items-center gap-2 mb-1">
                {currentState.icon}
                <h3 className="text-sm font-bold text-[#0E5A44] font-sans">
                  {currentState.title}
                </h3>
              </div>
              <p className="text-xs text-[#0E5A44] leading-relaxed font-normal pl-6">
                {currentState.description}
              </p>
            </div>
          </div>

          {/* Right Column: Feature Image Container using /images/ethics/19.png */}
          <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[440px] rounded-[32px] overflow-hidden">
            <Image
              src="/images/ethics/19.png"
              alt="Team evaluating rule and source state configurations in workspace"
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
