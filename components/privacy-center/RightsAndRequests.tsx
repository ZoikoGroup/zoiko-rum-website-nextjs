"use client";

import React, { useState } from "react";

interface ActionItem {
  title: string;
  neverPromiseLabel: string;
  neverPromiseText: string;
}

interface JourneyStep {
  step: string;
  title: string;
  subtext: string;
}

interface RequestStateItem {
  id: string;
  label: string;
  description: string;
}

const ACTION_ITEMS: ActionItem[] = [
  {
    title: "Access my personal data",
    neverPromiseLabel: "NEVER PROMISE",
    neverPromiseText: "All records or hidden third-party data disclosed.",
  },
  {
    title: "Correct my personal data",
    neverPromiseLabel: "NEVER PROMISE",
    neverPromiseText: "Overwriting authoritative verification facts.",
  },
  {
    title: "Delete my personal data",
    neverPromiseLabel: "NEVER PROMISE",
    neverPromiseText: "Immediate deletion of every record or backup.",
  },
  {
    title: "Receive / port my data",
    neverPromiseLabel: "NEVER PROMISE",
    neverPromiseText: "Records & Exports satisfies it automatically.",
  },
  {
    title: "Object / restrict processing",
    neverPromiseLabel: "NEVER PROMISE",
    neverPromiseText: "A universal pause of platform operations.",
  },
  {
    title: "Opt out / limit use",
    neverPromiseLabel: "NEVER PROMISE",
    neverPromiseText: "A universal no-processing result.",
  },
] as const;

const JOURNEY_STEPS: JourneyStep[] = [
  { step: "01", title: "Intent", subtext: "Plain language" },
  { step: "02", title: "Applicability", subtext: "No invented rights" },
  { step: "03", title: "Context", subtext: "Minimal data" },
  { step: "04", title: "Identity", subtext: "No blanket ID upload" },
  { step: "05", title: "Detail", subtext: "No passwords" },
  { step: "06", title: "Review", subtext: "Submit + fulfill" },
  { step: "07", title: "Submit", subtext: "No duplicates" },
  { step: "08", title: "Receipt", subtext: "No invented deadline" },
  { step: "09", title: "Status", subtext: "Permissioned only" },
  { step: "10", title: "Closure", subtext: "Scope explained" },
] as const;

const REQUEST_STATES: RequestStateItem[] = [
  {
    id: "not-started",
    label: "Not started",
    description: "Request preparation has not been initiated by the user.",
  },
  {
    id: "draft",
    label: "Draft",
    description:
      "Request parameters are drafted but not yet submitted to governance.",
  },
  {
    id: "submitted-received",
    label: "Submitted / received",
    description:
      "Submitted / received — The authoritative service confirms receipt. Reference and next step — no outcome claim.",
  },
  {
    id: "verification-required",
    label: "Verification required",
    description:
      "Identity or contextual entitlement checks require verification.",
  },
  {
    id: "in-progress",
    label: "In progress",
    description:
      "The authoritative domain owner is actively processing the request scope.",
  },
  {
    id: "partially-completed",
    label: "Partially completed",
    description:
      "Specific supported scopes are fulfilled; unsupported scopes are documented.",
  },
  {
    id: "completed",
    label: "Completed",
    description:
      "Request fulfillment is completed within the authoritative scope.",
  },
  {
    id: "denied-restricted",
    label: "Denied / restricted",
    description:
      "Legal or statutory exemptions prevent fulfillment of the requested action.",
  },
  {
    id: "withdrawn",
    label: "Withdrawn",
    description: "The request was explicitly withdrawn by the requester.",
  },
  {
    id: "source-unavailable",
    label: "Source unavailable",
    description:
      "Authoritative data source is currently unreachable for status confirmation.",
  },
] as const;

export default function RightsAndRequests() {
  const [contextResolved, setContextResolved] = useState<boolean>(true);
  const [selectedStateId, setSelectedStateId] =
    useState<string>("submitted-received");

  const selectedState =
    REQUEST_STATES.find((item) => item.id === selectedStateId) ||
    REQUEST_STATES[2];

  return (
    <section
      id="rights-and-requests"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                RIGHTS & REQUESTS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Start with the action <span className="text-[#0E5A44]">that</span>{" "}
              <br />
              <span className="text-[#0E5A44]">actually applies to you.</span>
            </h2>
          </div>

          {/* Context Selector Toggle */}
          <div className="flex flex-col gap-2 max-w-xs">
            <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
              No universal rights menu. Actions appear only when the
              authoritative source has resolved your context.
            </p>

            <div className="bg-[#EFECE6] p-1.5 rounded-2xl border border-black/10 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setContextResolved(true)}
                className={`text-xs font-mono font-medium py-2 px-3 rounded-xl transition-all cursor-pointer flex-1 text-center ${
                  contextResolved
                    ? "bg-white text-[#111827] font-bold shadow-2xs border border-black/10"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Context resolved (example)
              </button>
              <button
                type="button"
                onClick={() => setContextResolved(false)}
                className={`text-xs font-mono font-medium py-2 px-3 rounded-xl transition-all cursor-pointer flex-1 text-center ${
                  !contextResolved
                    ? "bg-white text-[#111827] font-bold shadow-2xs border border-black/10"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Context unknown
              </button>
            </div>
          </div>
        </div>

        {/* Grid Layout: Left Actions + Right Journey & States */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Applicable Actions List */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
              EXAMPLE: ACTIONS THE SOURCE SAYS APPLY HERE
            </span>

            {contextResolved ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ACTION_ITEMS.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-[20px] p-4 sm:p-5 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-3"
                  >
                    <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                      {item.title}
                    </h3>

                    <div className="flex flex-col gap-0.5 font-mono text-[10px]">
                      <span className="text-[#855B14] font-bold uppercase">
                        {item.neverPromiseLabel}
                      </span>
                      <p className="text-[#6B7280] font-medium leading-relaxed">
                        {item.neverPromiseText}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[24px] p-8 border border-black/10 text-center shadow-[0_4px_12px_#0000001A]">
                <p className="text-xs font-mono text-[#6B7280]">
                  Sign in or resolve your context to display applicable rights
                  actions.
                </p>
              </div>
            )}

            <p className="text-[11px] font-mono text-[#6B7280] mt-1">
              Submitting a request is not the same as completing it.
            </p>
          </div>

          {/* Right Column: Request Journey & Request States */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Request Journey (10 Steps) */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                REQUEST JOURNEY · TEN STEPS
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {JOURNEY_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="bg-white rounded-[16px] p-3 border border-black/10 shadow-2xs flex flex-col gap-1"
                  >
                    <span className="text-[10px] font-mono font-bold text-[#0E5A44]">
                      {step.step}
                    </span>
                    <h4 className="text-xs font-bold text-[#111827]">
                      {step.title}
                    </h4>
                    <p className="text-[10px] font-mono text-[#6B7280] truncate">
                      {step.subtext}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Request States */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                REQUEST STATES
              </span>

              {/* State Pills Grid */}
              <div className="flex flex-wrap gap-2">
                {REQUEST_STATES.map((stateItem) => {
                  const isSelected = stateItem.id === selectedStateId;

                  return (
                    <button
                      key={stateItem.id}
                      type="button"
                      onClick={() => setSelectedStateId(stateItem.id)}
                      className={`text-[11px] font-mono font-medium px-3.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#111827] text-white border-[#111827] font-bold shadow-xs"
                          : "bg-white text-[#4B5563] border-black/10 hover:border-black/30"
                      }`}
                    >
                      {stateItem.label}
                    </button>
                  );
                })}
              </div>

              {/* Status Explanation Callout */}
              <div className="bg-[#E1EDE8] border border-black/10 rounded-[18px] p-4 text-xs font-mono text-[#0E5A44] leading-relaxed shadow-2xs">
                {selectedState.description}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
