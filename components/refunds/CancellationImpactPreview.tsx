"use client";
import React, { useState } from "react";

interface ScenarioData {
  id: string;
  label: string;
  // Column 1: Current State
  currentState: {
    obligations: string;
    m1m2: string;
    m3: string;
    funding: string;
    release: string;
    payout: string;
    holdDispute: string;
  };
  // Column 2: Proposed Change
  proposedChange: {
    requestType: string;
    scope: string;
    effectivePoint: string;
    note: string;
  };
  // Column 3: Projected Impact
  projectedImpact: {
    engagement: string;
    milestonesAffected: string;
    refundRelevance: string;
    professionalImpact: string;
    approvals: string;
  };
}

const SCENARIOS: ScenarioData[] = [
  {
    id: "clean",
    label: "Clean",
    currentState: {
      obligations: "M3, M4 remaining",
      m1m2: "Accepted",
      m3: "Not started",
      funding: "Confirmed",
      release: "M1, M2 released",
      payout: "M2 completed",
      holdDispute: "None",
    },
    proposedChange: {
      requestType: "Cancel + refund review",
      scope: "Remaining: M3, M4",
      effectivePoint: "After M2 acceptance",
      note: "No effect is implied until evaluation succeeds.",
    },
    projectedImpact: {
      engagement: "Ends after M2",
      milestonesAffected: "M3, M4",
      refundRelevance: "Review required",
      professionalImpact: "Remaining scope ends",
      approvals: "Budget owner",
    },
  },
  {
    id: "payout-processing",
    label: "Payout processing",
    currentState: {
      obligations: "M3 remaining",
      m1m2: "Accepted",
      m3: "In flight",
      funding: "Processing",
      release: "M1 released",
      payout: "M2 processing",
      holdDispute: "None",
    },
    proposedChange: {
      requestType: "Halt & review",
      scope: "Active settlement",
      effectivePoint: "Immediate",
      note: "Pending payouts require settlement resolution.",
    },
    projectedImpact: {
      engagement: "Paused",
      milestonesAffected: "M2, M3",
      refundRelevance: "Pending confirmation",
      professionalImpact: "Execution halted",
      approvals: "Finance lead",
    },
  },
  {
    id: "active-dispute",
    label: "Active dispute",
    currentState: {
      obligations: "M2 under review",
      m1m2: "Disputed",
      m3: "Frozen",
      funding: "Escrow / Held",
      release: "M1 held",
      payout: "Blocked",
      holdDispute: "Active flag",
    },
    proposedChange: {
      requestType: "Dispute resolution",
      scope: "All milestones",
      effectivePoint: "Manual unlock",
      note: "Automatic cancellation disabled during active dispute.",
    },
    projectedImpact: {
      engagement: "Under arbitration",
      milestonesAffected: "All",
      refundRelevance: "Arbitration required",
      professionalImpact: "Scope frozen",
      approvals: "Support & Legal",
    },
  },
  {
    id: "stale-version",
    label: "Stale version",
    currentState: {
      obligations: "v1 snapshot",
      m1m2: "Outdated",
      m3: "Pending update",
      funding: "Stale reference",
      release: "Requires re-check",
      payout: "Halted",
      holdDispute: "Version mismatch",
    },
    proposedChange: {
      requestType: "Version sync",
      scope: "v2 upgrade",
      effectivePoint: "Preflight required",
      note: "Stale preview cannot authorize execution.",
    },
    projectedImpact: {
      engagement: "Re-evaluation needed",
      milestonesAffected: "v1 to v2",
      refundRelevance: "Recomputed",
      professionalImpact: "Pending sync",
      approvals: "System preflight",
    },
  },
] as const;

export default function CancellationImpactPreview(): React.JSX.Element {
  const [activeScenarioId, setActiveScenarioId] = useState<string>("clean");
  const scenario =
    SCENARIOS.find((s) => s.id === activeScenarioId) || SCENARIOS[0];

  return (
    <section
      id="impact-preview"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CANCELLATION IMPACT PREVIEW
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#111827] leading-tight">
              Current state → proposed <br />
change →{" "}
              <span className="text-[#0E5A44]">projected impact.</span>
            </h2>
          </div>

          <div className="text-xs text-[#6B7280] font-normal max-w-xs leading-relaxed pb-2">
            Switch scenarios to see warnings. A stale preview can never
            authorize execution.
          </div>
        </div>

        {/* Scenario Selection Tabs */}
        <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono mr-2 shrink-0">
            SCENARIO
          </span>
          {SCENARIOS.map((item) => {
            const isSelected = item.id === activeScenarioId;
            return (
              <button
                key={item.id}
                onClick={() => setActiveScenarioId(item.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all shrink-0 ${
                  isSelected
                    ? "bg-[#111827] text-white shadow-xs"
                    : "bg-white border border-black/15 text-[#374151] hover:bg-gray-50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Scenario Card Container */}
        <div className="bg-white rounded-3xl border border-black/10 shadow-sm overflow-hidden">
          {/* Top Project Bar Inside Card */}
          <div className="px-6 sm:px-8 py-5 border-b border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#111827] mb-1">
                Finance Transformation · ENG—••••
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
                <span>
                  Parties{" "}
                  <strong className="text-[#111827]">
                    Buyer · Example Advisory LLC
                  </strong>
                </span>
                <span>·</span>
                <span>
                  Contract <strong className="text-[#111827]">v4</strong>
                </span>
                <span>·</span>
                <span>
                  Lifecycle{" "}
                  <strong className="text-[#111827]">In delivery</strong>
                </span>
                <span>·</span>
                <span>
                  Data as of{" "}
                  <strong className="text-[#111827] font-mono">
                    [timestamp]
                  </strong>
                </span>
              </div>
            </div>

            <span className="bg-[#E1EDE8] text-[#0E5A44] border border-[#0E5A44]/20 text-xs font-bold px-4 py-1.5 rounded-full">
              Current
            </span>
          </div>

          {/* Three-Column Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-black/10">
            {/* Column 1: Current State */}
            <div className="p-6 sm:p-8 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 rounded-full bg-[#111827] text-white text-[10px] font-bold flex items-center justify-center font-mono">
                    1
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono">
                    CURRENT STATE
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-black/5 text-xs sm:text-sm">
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Obligations</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.currentState.obligations}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">M1 - M2</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.currentState.m1m2}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">M3</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.currentState.m3}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Funding</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.currentState.funding}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Release</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.currentState.release}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Payout</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.currentState.payout}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Hold / dispute</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.currentState.holdDispute}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Proposed Change */}
            <div className="p-6 sm:p-8 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 rounded-full bg-[#111827] text-white text-[10px] font-bold flex items-center justify-center font-mono">
                    2
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono">
                    PROPOSED CHANGE
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-black/5 text-xs sm:text-sm mb-6">
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Request type</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.proposedChange.requestType}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Scope</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.proposedChange.scope}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Effective point</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.proposedChange.effectivePoint}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#6B7280] font-normal leading-relaxed pt-4 border-t border-black/5">
                  {scenario.proposedChange.note}
                </p>
              </div>
            </div>

            {/* Column 3: Projected Impact (With #FCFBF9 Background) */}
            <div className="p-6 sm:p-8 bg-[#FCFBF9] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 rounded-full bg-[#111827] text-white text-[10px] font-bold flex items-center justify-center font-mono">
                    3
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono">
                    PROJECTED IMPACT
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-black/5 text-xs sm:text-sm">
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Engagement</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.projectedImpact.engagement}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Milestones affected</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.projectedImpact.milestonesAffected}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Refund relevance</span>
                    <span className="font-semibold text-[#855B14] bg-[#F5ECE0] border border-[#EAD3B9] px-2.5 py-0.5 rounded">
                      {scenario.projectedImpact.refundRelevance}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Professional impact</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.projectedImpact.professionalImpact}
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#6B7280]">Approvals</span>
                    <span className="font-semibold text-[#111827]">
                      {scenario.projectedImpact.approvals}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Card Footer: Policy Basis & Actions */}
          <div className="bg-white border-t border-black/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-2">
              <span>
                Policy basis{" "}
                <strong className="text-[#111827] font-mono">
                  [Policy profile] v[n]
                </strong>
              </span>
              <span className="hidden sm:inline">·</span>
              <span>
                Terms{" "}
                <strong className="text-[#111827] font-mono">
                  [Governing term reference]
                </strong>
              </span>
              <span className="hidden sm:inline">·</span>
              <span>
                Market / program{" "}
                <strong className="text-[#111827] font-mono">
                  [Qualifier]
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <a
                href="#"
                className="bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-xs text-center"
              >
                Continue to request
              </a>
              <a
                href="#"
                className="bg-white border border-black/15 hover:bg-gray-50 text-[#111827] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-2xs text-center"
              >
                Review terms
              </a>
              <a
                href="#"
                className="bg-white border border-black/15 hover:bg-gray-50 text-[#111827] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-2xs text-center hidden md:inline-block"
              >
                Contact support
              </a>
              <a
                href="#"
                className="bg-white border border-red-200 hover:bg-red-50 text-[#991B1B] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-2xs text-center"
              >
                Cancel preview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
