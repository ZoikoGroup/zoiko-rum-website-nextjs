"use client";

import React, { useState } from "react";
import Image from "next/image";

interface StateOption {
  id: string;
  label: string;
  useWhen: string;
  uiTreatment: string;
  mustNotImply: string;
}

const NINE_STATES: StateOption[] = [
  {
    id: "not-evaluated",
    label: "Not evaluated",
    useWhen: "EVALUATION HAS NOT BEEN REQUESTED OR STARTED FOR THIS SCOPE.",
    uiTreatment: "NEUTRAL / INACTIVE; NO POSITIVE OR NEGATIVE EMPHASIS.",
    mustNotImply: "FAILED CHECK OR INELIGIBILITY.",
  },
  {
    id: "in-review",
    label: "In review",
    useWhen: "SUBMITTED EVIDENCE IS UNDER AUTHORITATIVE EVALUATION.",
    uiTreatment: "PENDING INDICATOR; CLEARLY MARKED IN-PROGRESS.",
    mustNotImply: "GUARANTEED APPROVAL OR INTERIM RIGHT.",
  },
  {
    id: "current-confirmed",
    label: "Current / confirmed",
    useWhen: "THE AUTHORITATIVE SOURCE CONFIRMS THE SCOPED STATE.",
    uiTreatment:
      "POSITIVE BUT QUALIFIED; SCOPE, SOURCE AND CURRENTNESS EXPOSED.",
    mustNotImply: "UNIVERSAL SUITABILITY OR PERMANENT STATUS.",
  },
  {
    id: "attention-required",
    label: "Attention required",
    useWhen: "ACTION NEEDED FROM SUBJECT OR SOURCE TO MAINTAIN OR RENEW STATE.",
    uiTreatment: "WARN / ACTION NEEDED INDICATOR; ACTION PATH EXPOSED.",
    mustNotImply: "IRREVOCABLE REVOCATION OR FRAUD.",
  },
  {
    id: "expired-stale",
    label: "Expired / stale",
    useWhen: "THE DEFINED VALIDITY PERIOD OR REFRESH WINDOW HAS PASSED.",
    uiTreatment: "STALE STATE; POSITIVE EMPHASIS REMOVED.",
    mustNotImply: "PERMANENT DISQUALIFICATION.",
  },
  {
    id: "revoked-not-current",
    label: "Revoked / not current",
    useWhen: "THE ISSUING OR AUTHORITATIVE SOURCE REPORTS STATE AS INACTIVE.",
    uiTreatment: "NEGATIVE / INACTIVE STATE CLEARLY SHOWN.",
    mustNotImply: "CRIMINAL FINDING OR GENERAL FAULT.",
  },
  {
    id: "source-unavailable",
    label: "Source unavailable",
    useWhen: "THE AUTHORITATIVE SOURCE CANNOT BE REACHED OR CHECKED.",
    uiTreatment: "NEUTRAL / UNREACHABLE; STATE HELD AS UNCONFIRMED.",
    mustNotImply: "FAILED CHECK OR ACTIVE VALIDATION.",
  },
  {
    id: "not-applicable",
    label: "Not applicable",
    useWhen: "THE SCOPE OR JURISDICTION DOES NOT REQUIRE THIS CHECK.",
    uiTreatment: "DIMMED / OUT OF SCOPE INDICATOR.",
    mustNotImply: "EXEMPTION BY SPECIAL PERMISSION.",
  },
  {
    id: "restricted",
    label: "Restricted",
    useWhen: "DETAILS OR EVIDENCE ARE RESTRICTED TO AUTHORIZED REVIEWERS.",
    uiTreatment: "PROTECTED / RESTRICTED ACCESS INDICATOR.",
    mustNotImply: "PUBLIC VERIFICATION STATE.",
  },
] as const;

export default function TrustStates() {
  const [selectedStateId, setSelectedStateId] =
    useState<string>("current-confirmed");

  const activeState =
    NINE_STATES.find((state) => state.id === selectedStateId) || NINE_STATES[2];

  return (
    <section className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              HOW TO READ A TRUST STATE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Nine states.{" "}
            <span className="text-[#0E5A44]">Text first, color second.</span>
          </h2>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Interactive State Badges, Details & Status Rule Box */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* 9 State Badges Wrapper */}
            <div className="flex flex-wrap gap-2.5">
              {NINE_STATES.map((state) => {
                const isSelected = state.id === activeState.id;

                return (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => setSelectedStateId(state.id)}
                    className={`text-xs font-medium px-4 py-2 rounded-xl transition-all border cursor-pointer ${
                      isSelected
                        ? "bg-[#111827] text-white border-[#111827] shadow-sm font-semibold"
                        : "bg-white text-[#4B5563] border-black/10 hover:border-black/20 hover:text-[#111827]"
                    }`}
                  >
                    {state.label}
                  </button>
                );
              })}
            </div>

            {/* 3 Callout Cards for Selected State Semantics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* USE WHEN */}
              <div className="bg-white p-4 rounded-2xl border border-black/10 shadow-2xs flex flex-col gap-1.5">
                <span className="text-[9px] font-mono font-bold text-[#6B7280] uppercase tracking-wider">
                  USE WHEN
                </span>
                <p className="text-[10.5px] font-mono text-[#374151] leading-relaxed">
                  {activeState.useWhen}
                </p>
              </div>

              {/* UI TREATMENT */}
              <div className="bg-white p-4 rounded-2xl border border-black/10 shadow-2xs flex flex-col gap-1.5">
                <span className="text-[9px] font-mono font-bold text-[#6B7280] uppercase tracking-wider">
                  UI TREATMENT
                </span>
                <p className="text-[10.5px] font-mono text-[#374151] leading-relaxed">
                  {activeState.uiTreatment}
                </p>
              </div>

              {/* MUST NOT IMPLY */}
              <div className="bg-white p-4 rounded-2xl border border-black/10 shadow-2xs flex flex-col gap-1.5">
                <span className="text-[9px] font-mono font-bold text-[#855B14] uppercase tracking-wider">
                  MUST NOT IMPLY
                </span>
                <p className="text-[10.5px] font-mono text-[#374151] leading-relaxed">
                  {activeState.mustNotImply}
                </p>
              </div>
            </div>

            {/* Bottom Status Color Rule Callout Box */}
            <div className="bg-[#F5ECE0] p-4 sm:p-5 rounded-2xl border border-black/5">
              <p className="text-xs text-[#374151] leading-relaxed">
                <span className="font-bold text-[#111827]">
                  Status color rule
                </span>{" "}
                · Every state needs text and an accessible description. Green
                never means "universally safe." Source unavailable ≠ expired.
              </p>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-[32px] overflow-hidden border border-black/10 shadow-md bg-gray-100">
            <Image
              src="/images/trust/3.png"
              alt="Team members reviewing digital dashboard and trust state rules"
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
