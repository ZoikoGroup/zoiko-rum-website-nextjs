"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface DisclosureState {
  id: string;
  label: string;
  statusTitle: string;
  statusDescription: string;
  controlText: string;
}

const DISCLOSURE_STATES: DisclosureState[] = [
  {
    id: "approved-current",
    label: "Approved / current",
    statusTitle: "Rendered",
    statusDescription:
      "The fact is source-backed and within its review window.",
    controlText:
      'Control · Never translate "restricted" or "not supplied" into "none." Absence of published ownership detail is not evidence that no ownership relationship exists.',
  },
  {
    id: "approved-review-due",
    label: "Approved / review due",
    statusTitle: "Review Required",
    statusDescription:
      "The fact remains published but has passed its periodic verification window.",
    controlText:
      "Control · Maintain active rendering while initiating automated source re-verification workflows.",
  },
  {
    id: "draft",
    label: "Draft",
    statusTitle: "Unpublished",
    statusDescription:
      "Corporate fact is under review and pending compliance approval.",
    controlText:
      "Control · Do not display unverified draft disclosures in public corporate environments.",
  },
  {
    id: "restricted",
    label: "Restricted",
    statusTitle: "Access Constrained",
    statusDescription:
      "Fact is subject to legal, regulatory, or contractual confidentiality boundaries.",
    controlText:
      "Control · Omit restricted details without asserting non-existence or zero value.",
  },
  {
    id: "unavailable",
    label: "Unavailable",
    statusTitle: "Source Missing",
    statusDescription:
      "Data source is unreachable, unmapped, or temporarily offline.",
    controlText:
      "Control · Display fallback posture without creating secondary assumptions.",
  },
  {
    id: "retired",
    label: "Retired",
    statusTitle: "Historical",
    statusDescription:
      "Corporate fact has been superseded by an updated source-controlled record.",
    controlText:
      "Control · Preserve audit trajectory in archival data stores while removing active rendering.",
  },
  {
    id: "not-applicable",
    label: "Not applicable",
    statusTitle: "Out of Scope",
    statusDescription:
      "Fact domain does not apply to this entity or operational scope.",
    controlText:
      "Control · Clearly mark boundary scope to distinguish non-applicability from missing data.",
  },
];

export default function FactProvenanceSection() {
  const [activeStateId, setActiveStateId] =
    useState<string>("approved-current");

  const currentState =
    DISCLOSURE_STATES.find((s) => s.id === activeStateId) ||
    DISCLOSURE_STATES[0];

  return (
    <section
      id="fact-provenance-currentness"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FACT PROVENANCE &amp; CURRENTNESS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Absence is never <br />
              <span className="text-[#0E5A44]">a negative fact.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Every corporate fact carries a disclosure state. Select one to see
            how the page treats it.
          </p>
        </div>

        {/* Master Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive State Pills and Status Cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Interactive State Selector Pills */}
            <div className="flex flex-wrap gap-2.5">
              {DISCLOSURE_STATES.map((state) => {
                const isActive = activeStateId === state.id;

                return (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => setActiveStateId(state.id)}
                    className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer font-medium ${
                      isActive
                        ? "bg-[#0F151B] text-white border-[#0F151B] shadow-sm font-semibold"
                        : "bg-white text-[#4B5563] border-black/10 hover:border-black/25 hover:text-[#111827]"
                    }`}
                  >
                    {state.label}
                  </button>
                );
              })}
            </div>

            {/* Active Status Display Card (Light Green Container) */}
            <div className="bg-[#E1EDE8] rounded-[24px] p-6 sm:p-7 border border-[#0E5A44]/20 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#0E5A44]">
                <Check className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-bold tracking-tight">
                  {currentState.statusTitle}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#0E5A44] leading-relaxed font-normal">
                {currentState.statusDescription}
              </p>
            </div>

            {/* Governance Control Directive Box (Warm Amber Container) */}
            <div className="bg-[#FEF3C7]/80 rounded-[24px] p-6 sm:p-7 border border-amber-200/90 text-xs sm:text-[12.5px] text-[#92400E] leading-relaxed font-normal">
              {currentState.controlText}
            </div>
          </div>

          {/* Right Column: Image Preview Card */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:min-h-[400px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900">
            <Image
              src="/images/corporate/17.png"
              alt="Developer working on laptop analyzing data provenance and currentness states"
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
