"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  AlertTriangle,
  Clock,
  ShieldAlert,
  Ban,
  RefreshCw,
  HelpCircle,
} from "lucide-react";

interface FailureState {
  id: string;
  label: string;
  quote: string;
  subtext: string;
  icon: React.ReactNode;
  exceptionWarning: string;
}

const FAILURE_STATES: FailureState[] = [
  {
    id: "default",
    label: "Default",
    quote: "“View the authoritative source.”",
    subtext: "Approved explanation and live specialist links.",
    icon: <Check className="w-4 h-4 text-[#0E5A44]" />,
    exceptionWarning:
      "Exceptions - Waivers and temporary decisions are scoped, attributed and time-bounded by their source owner — and a change re-triggers review.",
  },
  {
    id: "loading",
    label: "Loading",
    quote: "“Retrieving source status...”",
    subtext:
      "State determination in progress. Pending authoritative verification response.",
    icon: <RefreshCw className="w-4 h-4 text-[#0E5A44] animate-spin" />,
    exceptionWarning:
      "Exceptions - System cannot evaluate policy while source data fetch is in progress.",
  },
  {
    id: "source-unavailable",
    label: "Source unavailable",
    quote: "“Authoritative record host unreachable.”",
    subtext:
      "Governance fails safe. No positive clearance implied during connection loss.",
    icon: <Ban className="w-4 h-4 text-amber-700" />,
    exceptionWarning:
      "Exceptions - Downtime fails safe to non-clearance until authoritative connection restores.",
  },
  {
    id: "stale-review-due",
    label: "Stale / review due",
    quote: "“Verification window expired.”",
    subtext:
      "Previous clearance is no longer current. Re-verification required.",
    icon: <Clock className="w-4 h-4 text-amber-700" />,
    exceptionWarning:
      "Exceptions - Expired credentials automatically trigger secondary governance review.",
  },
  {
    id: "restricted",
    label: "Restricted",
    quote: "“Access to evidence limited by least-privilege policy.”",
    subtext:
      "State is recorded but detailed evidence requires elevated authority scope.",
    icon: <ShieldAlert className="w-4 h-4 text-rose-700" />,
    exceptionWarning:
      "Exceptions - Restricted visibility does not equal negative evaluation.",
  },
  {
    id: "no-applicable-policy",
    label: "No applicable policy",
    quote: "“No policy rule mapped for current jurisdiction or context.”",
    subtext:
      "Neutral state. Context falls back to baseline marketplace requirements.",
    icon: <HelpCircle className="w-4 h-4 text-gray-600" />,
    exceptionWarning:
      "Exceptions - Unmapped rules do not auto-grant policy exemption.",
  },
  {
    id: "conflicting-inputs",
    label: "Conflicting inputs",
    quote: "“Mismatched data across authoritative sources detected.”",
    subtext: "Governance holds state until source discrepancy is resolved.",
    icon: <AlertTriangle className="w-4 h-4 text-rose-700" />,
    exceptionWarning:
      "Exceptions - Conflict resolution requires manual source owner sign-off.",
  },
];

export default function ExceptionsAndSafeFailureSection() {
  const [activeStateId, setActiveStateId] = useState<string>("default");

  const currentState =
    FAILURE_STATES.find((s) => s.id === activeStateId) || FAILURE_STATES[0];

  return (
    <section
      id="exceptions-conflicts-safe-failure"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                EXCEPTIONS, CONFLICTS & SAFE FAILURE
              </span>
            </div>

            <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Unknown, unavailable and not <br />
              applicable{" "}
              <span className="text-[#0E5A44]">are different states.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-sm leading-relaxed lg:text-right">
            When inputs conflict or a source is unavailable, governance fails
            safe — it never implies a healthy, current truth.
          </p>
        </div>

        {/* Interactive Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Interactive State Pills & Output Boxes */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Filter Pills Array */}
            <div className="flex items-center gap-2.5 flex-wrap">
              {FAILURE_STATES.map((state) => {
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

            {/* Dynamic Status Display Box */}
            <div className="bg-[#E6F4F1] rounded-2xl p-6 border border-[#34D1BF]/30 flex flex-col gap-2 transition-all">
              <div className="flex items-center gap-2 mb-1">
                {currentState.icon}
                <span className="text-sm font-bold text-[#0E5A44] font-sans">
                  {currentState.quote}
                </span>
              </div>
              <p className="text-xs text-[#0E5A44] leading-relaxed font-normal pl-6">
                {currentState.subtext}
              </p>
            </div>

            {/* Exceptions Warning Box */}
            <div className="bg-[#FEF3C7]/80 rounded-2xl p-5 border border-amber-200/80">
              <p className="text-xs text-[#92400E] leading-relaxed">
                <strong className="font-bold font-mono">Exceptions - </strong>
                {currentState.exceptionWarning.replace(/^Exceptions - /, "")}
              </p>
            </div>
          </div>

          {/* Right Column: Image Container using /images/gov/12.png */}
          <div className="lg:col-span-5 relative min-h-[360px] sm:min-h-[420px] rounded-[32px] overflow-hidden bg-gray-900 border border-black/10 shadow-[0_4px_20px_#0000001A]">
            <Image
              src="/images/gov/12.png"
              alt="Manager evaluating operational exception logs and safe failure status"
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
