"use client"
import React, { useState } from "react";
import Image from "next/image";

interface LifecycleState {
  id: string;
  label: string;
  badgeLabel: string;
  statusText: string;
  commercialSummary: string;
  entitlementsText: string;
  renewalText: string;
}

const LIFECYCLE_STATES: LifecycleState[] = [
  {
    id: "not-configured",
    label: "Not configured",
    badgeLabel: "Not configured",
    statusText: "No active membership option selected.",
    commercialSummary: "No billing activity recorded.",
    entitlementsText: "Standard base account entitlements.",
    renewalText: "None scheduled.",
  },
  {
    id: "available",
    label: "Available",
    badgeLabel: "Available",
    statusText: "Membership catalog options ready for configuration.",
    commercialSummary: "Terms ready for review.",
    entitlementsText: "Preview available entitlements in catalog.",
    renewalText: "N/A",
  },
  {
    id: "selected-not-committed",
    label: "Selected — not committed",
    badgeLabel: "Draft",
    statusText: "Option selected; awaiting term confirmation.",
    commercialSummary: "[Price] [CUR] · pending confirmation.",
    entitlementsText: "[Proposed entitlements] — pending approval.",
    renewalText: "N/A",
  },
  {
    id: "pending-activation",
    label: "Pending activation",
    badgeLabel: "Pending",
    statusText: "Payment processed; initializing catalog entitlements.",
    commercialSummary: "[Price] [CUR] · [basis] · processing.",
    entitlementsText: "[Approved entitlements] — activating soon.",
    renewalText: "Effective upon activation date.",
  },
  {
    id: "active",
    label: "Active",
    badgeLabel: "Active",
    statusText: "Current membership is effective.",
    commercialSummary: "[Price] [CUR] · [basis] · as of [timestamp]",
    entitlementsText: "[Approved entitlements] — View all",
    renewalText: "Renews [authoritative date]",
  },
  {
    id: "change-scheduled",
    label: "Change scheduled",
    badgeLabel: "Scheduled",
    statusText: "Modification requested for next billing cycle.",
    commercialSummary: "Transition to [New Option] queued.",
    entitlementsText: "Current entitlements active until renewal.",
    renewalText: "Effective on [next term date]",
  },
  {
    id: "action-needed",
    label: "Action needed",
    badgeLabel: "Action required",
    statusText: "Payment update or compliance revalidation required.",
    commercialSummary: "Grace period active until [timestamp]",
    entitlementsText: "Temporary access maintained.",
    renewalText: "Pending payment resolution.",
  },
  {
    id: "canceled-ending",
    label: "Canceled · ending",
    badgeLabel: "Ending soon",
    statusText: "Cancellation recorded; access active through term end.",
    commercialSummary: "Final term active; no further billing.",
    entitlementsText: "[Approved entitlements] active until expiry.",
    renewalText: "Term expires [authoritative date]",
  },
  {
    id: "ended",
    label: "Ended",
    badgeLabel: "Ended",
    statusText: "Membership term has completed.",
    commercialSummary: "Archived record.",
    entitlementsText: "Base level access only.",
    renewalText: "Expired on [historical date]",
  },
] as const;

export default function CurrentMembershipSignedIn() {
  const [selectedStateId, setSelectedStateId] = useState<string>("active");
  const currentState =
    LIFECYCLE_STATES.find((s) => s.id === selectedStateId) ||
    LIFECYCLE_STATES[4];

  return (
    <section
      id="current-membership"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CURRENT MEMBERSHIP · SIGNED IN
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-2xl">
              Your membership,{" "}
              <span className="text-[#0E5A44]">exactly as it stands.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Select a lifecycle state to preview the workspace. Example data.
          </p>
        </div>

        {/* Content Layout: Left Card, Right Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Lifecycle Workspace Container */}
          <div className="lg:col-span-7 bg-white rounded-[32px] overflow-hidden border border-black/10 shadow-lg flex flex-col">
            {/* Header Div (#F6F4EF) */}
            <div className="bg-[#F6F4EF] p-6 sm:p-7 flex items-center justify-between border-b border-black/10">
              <h3 className="text-lg font-bold text-[#111827]">
                [Your membership] · Professional
              </h3>
              <span className="bg-[#E1EDE8] text-[#0E5A44] border border-[#C5DED5] text-[10px] font-bold px-3 py-1 rounded-full uppercase font-mono">
                {currentState.badgeLabel}
              </span>
            </div>

            {/* Interactive Lifecycle State Selectors */}
            <div className="p-6 sm:p-7 border-b border-black/10 bg-white">
              <div className="flex flex-wrap gap-2">
                {LIFECYCLE_STATES.map((state) => {
                  const isSelected = state.id === selectedStateId;
                  return (
                    <button
                      key={state.id}
                      onClick={() => setSelectedStateId(state.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-[#111827] text-white shadow-xs"
                          : "bg-white text-[#374151] border border-black/10 hover:bg-gray-50"
                      }`}
                    >
                      {state.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Status & Details Grid */}
            <div className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white font-mono text-xs">
              {/* STATUS */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-1">
                  STATUS
                </span>
                <span className="text-[#111827] font-sans font-medium text-sm">
                  {currentState.statusText}
                </span>
              </div>

              {/* COMMERCIAL SUMMARY */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-1">
                  COMMERCIAL SUMMARY
                </span>
                <span className="text-[#111827] font-sans font-medium text-sm">
                  {currentState.commercialSummary}
                </span>
              </div>

              {/* ENTITLEMENTS */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-1">
                  ENTITLEMENTS
                </span>
                <span className="text-[#111827] font-sans font-medium text-sm">
                  {currentState.entitlementsText}
                </span>
              </div>

              {/* RENEWAL / NEXT EVENT */}
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-1">
                  RENEWAL / NEXT EVENT
                </span>
                <span className="text-[#111827] font-sans font-medium text-sm">
                  {currentState.renewalText}
                </span>
              </div>
            </div>

            {/* Card Footer (#FCFBF9) */}
            <div className="bg-[#FCFBF9] p-6 sm:p-7 border-t border-black/10 flex flex-wrap items-center gap-3">
              <button className="bg-[#111827] hover:bg-black text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors shadow-xs">
                Review available changes
              </button>
              <button className="bg-white hover:bg-gray-50 text-[#111827] border border-black/15 text-xs font-semibold px-4 py-3 rounded-xl transition-colors">
                Billing records
              </button>
              <button className="bg-white hover:bg-gray-50 text-[#111827] border border-black/15 text-xs font-semibold px-4 py-3 rounded-xl transition-colors">
                Membership history
              </button>
              <button className="bg-white hover:bg-gray-50 text-[#111827] border border-black/15 text-xs font-semibold px-4 py-3 rounded-xl transition-colors">
                Get help
              </button>
            </div>
          </div>

          {/* Right Column: Image and Policy Box */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Preview Box */}
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-md border border-black/10 bg-gray-200">
              <Image
                src="/images/member/12.png"
                alt="Professional reviewing current membership workspace on laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Policy Callout Box */}
            <div className="bg-[#FCFBF9] rounded-3xl p-6 border border-black/10 shadow-2xs">
              <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono block mb-2">
                NEVER ONE-CLICK
              </span>
              <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                A material paid change always goes through preview, revalidation
                and explicit confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
