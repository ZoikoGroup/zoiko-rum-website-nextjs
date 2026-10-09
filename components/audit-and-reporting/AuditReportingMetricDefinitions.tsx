"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

type SemanticMetric = {
  id: string;
  label: string;
  key: string;
  version: string;
  badge: string;
  definition: string;
  population: string;
  numeratorDenominator: string;
  timeWindow: string;
  sourceDomains: string;
  freshness: string;
  currencyUnits: string;
  permissions: string;
  ownerPolicy: string;
};

const METRIC_ITEMS: SemanticMetric[] = [
  {
    id: "engagements",
    label: "Governed engagements",
    key: "governed_engagements",
    version: "semantic v1.4",
    badge: "Reserved",
    definition: "Engagements operating under an active, verified buyer policy profile.",
    population: "Active commercial contracts in scope.",
    numeratorDenominator: "Active count — no rate",
    timeWindow: "Contract signing through closeout archival",
    sourceDomains: "Contracts & SOW · Policy Engine",
    freshness: "Continuous projection sync from upstream contract ledger",
    currencyUnits: "Integer count",
    permissions: "Enterprise Program Directors, Procurement Leads",
    ownerPolicy: "Procurement Committee; changes require dual-key signoff",
  },
  {
    id: "approvals",
    label: "Approval decisions",
    key: "approval_decisions",
    version: "semantic v[n]",
    badge: "Reserved",
    definition: "Final decision events on approval\nrequests.",
    population: "Decision requests in scope.",
    numeratorDenominator: "Count — no rate",
    timeWindow: "Event time vs completion time ·\ntimezone policy",
    sourceDomains: "Approval Workflows",
    freshness: "Refresh mode · expected delay · last\nsuccessful update",
    currencyUnits: "Not applicable",
    permissions: "Who may view the metric and drill-\nthrough data",
    ownerPolicy: "Semantic owner; material changes\ncreate a new version",
  },
  {
    id: "changes",
    label: "Material contract / scope changes",
    key: "material_contract_changes",
    version: "semantic v1.2",
    badge: "Reserved",
    definition: "Executed amendments, SOW adjustments and scope modifications.",
    population: "Change orders impacting milestone criteria, budget or terms.",
    numeratorDenominator: "Executed change order count",
    timeWindow: "Date of change request to formal bilateral execution",
    sourceDomains: "Contracts & SOW · Version Management",
    freshness: "Synchronous with change order execution completion",
    currencyUnits: "Count and net delta value",
    permissions: "Commercial Managers, Procurement Leads, Legal Reviewers",
    ownerPolicy: "Legal & Contracting Operations; material changes create a new version",
  },
  {
    id: "exceptions",
    label: "Exceptions / disputes",
    key: "exceptions_disputes",
    version: "semantic v2.0",
    badge: "Reserved",
    definition: "Policy waiver applications and formal milestone escrow disputes.",
    population: "All logged exception dossiers and dispute mediation records.",
    numeratorDenominator: "Total recorded cases categorized by resolution state",
    timeWindow: "Filing timestamp through resolution closure",
    sourceDomains: "Policy Engine · Dispute Framework",
    freshness: "Immediate trigger upon dossier state change",
    currencyUnits: "Integer count",
    permissions: "Risk Committee, Legal Reviewers, Compliance Officers",
    ownerPolicy: "Corporate Governance Officer; changes increment semantic version",
  },
  {
    id: "completeness",
    label: "Evidence completeness",
    key: "evidence_completeness",
    version: "semantic v3.0",
    badge: "Reserved",
    definition: "Ratio of required artifact hashes collected vs required by policy profile.",
    population: "All closed milestones and executed deliverables.",
    numeratorDenominator: "Verified artifact count / Required evidence count",
    timeWindow: "Deliverable acceptance window",
    sourceDomains: "Delivery Governance · Verification Storage",
    freshness: "Recalculated upon milestone acceptance",
    currencyUnits: "Percentage (0% to 100%)",
    permissions: "Auditors, Program Managers, Risk Analysts",
    ownerPolicy: "Enterprise Quality & Compliance; changes create a new version",
  },
  {
    id: "median_time",
    label: "Median approval time",
    key: "median_approval_time",
    version: "semantic v1.1",
    badge: "Reserved",
    definition: "Median elapsed duration from approval routing to terminal decision.",
    population: "All resolved multi-stage approval requests in reporting window.",
    numeratorDenominator: "Median of (Decision Timestamp - Route Initiation Timestamp)",
    timeWindow: "Closed approval requests within reporting quarter",
    sourceDomains: "Approval Workflows",
    freshness: "Batch daily calculation at 00:00 UTC",
    currencyUnits: "Hours / Business Days",
    permissions: "Procurement Operations, Executive Leadership",
    ownerPolicy: "Operations Analytics Team; changes create a new version",
  },
];

export default function AuditReportingMetricDefinitions() {
  const [selectedId, setSelectedId] = useState<string>("approvals");
  const metric = METRIC_ITEMS.find((m) => m.id === selectedId) || METRIC_ITEMS[1];

  return (
    <section id="metric-definitions" className="w-full bg-[#FAF9F6] py-16 lg:py-24 border-b border-stone-200/80">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col justify-start items-start gap-8">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[760px]">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Metric definitions &amp; freshness
              </span>
            </div>

            {/* Dual font title */}
            <div className="flex flex-wrap items-baseline gap-x-3.5">
              <span className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                A number you can
              </span>
              <span className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                look inside.
              </span>
            </div>
          </div>

          {/* Subtext on right */}
          <div className="max-w-[460px] pb-1">
            <p className="text-stone-500 text-base font-normal font-['Geist'] leading-6">
              A metric isn&apos;t publishable until it has an approved semantic contract.
            </p>
          </div>
        </div>

        {/* 2-Column Main Workspace */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: 6 Metric Selector Buttons + Photo Card (5 cols on lg) */}
          <div className="lg:col-span-4 xl:col-span-4 w-full flex flex-col gap-2">
            {/* 6 Selector Buttons */}
            {METRIC_ITEMS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full min-h-14 px-4 py-4 rounded-2xl bg-white flex items-center justify-between text-left transition-all cursor-pointer ${
                    isSelected
                      ? "shadow-[inset_0px_0px_0px_2px_rgba(20,26,33,1.00)]"
                      : "border border-stone-200/90 hover:border-stone-300"
                  }`}
                >
                  <span className="text-gray-900 text-base font-normal font-['Geist'] leading-6 pr-2">
                    {item.label}
                  </span>
                  <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-gray-900" />
                  </div>
                </button>
              );
            })}

            {/* Photographic Asset Card (411x220 in Figma) */}
            <div className="w-full h-56 pt-2">
              <div className="relative w-full h-full bg-[#E5DFD9] rounded-2xl overflow-hidden border border-stone-200/80 shadow-xs">
                <Image
                  src="/images/audit-and-reporting/image (25).png"
                  alt="Audit and review verification workspace"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 411px"
                />
                <div className="absolute inset-0 rounded-2xl shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Column: Semantic Contract Inspector Card (8 cols on lg) */}
          <div className="lg:col-span-8 xl:col-span-8 w-full bg-white rounded-3xl border border-stone-200/90 shadow-xs flex flex-col overflow-hidden">
            {/* Card Header */}
            <div className="px-5 py-4 bg-[#FAF9F6] border-b border-stone-200 flex justify-between items-center flex-wrap gap-3">
              <div className="flex flex-col gap-0.5">
                <h3 className="text-gray-900 text-lg font-normal font-['Geist'] leading-7">
                  {metric.label}
                </h3>
                <div className="text-stone-500 text-xs font-normal font-['Geist_Mono'] leading-4">
                  metric_key: {metric.key} · {metric.version}
                </div>
              </div>
              <div className="px-2 pt-[3px] pb-1 bg-[#FAF5EE] rounded-md border border-stone-300 flex items-center justify-center">
                <span className="text-stone-700 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                  {metric.badge}
                </span>
              </div>
            </div>

            {/* 3x3 Matrix Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 divide-stone-200">
              {/* Column 1 */}
              <div className="flex flex-col divide-y divide-stone-200 md:border-r border-stone-200">
                {/* 1. Definition */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Definition
                  </div>
                  <div className="text-stone-600 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide whitespace-pre-line">
                    {metric.definition}
                  </div>
                </div>

                {/* 4. Time Window */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Time window
                  </div>
                  <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5 whitespace-pre-line">
                    {metric.timeWindow}
                  </div>
                </div>

                {/* 7. Currency / units */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Currency / units
                  </div>
                  <div className="text-stone-600 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    {metric.currencyUnits}
                  </div>
                </div>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col divide-y divide-stone-200 md:border-r border-stone-200">
                {/* 2. Population */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Population
                  </div>
                  <div className="text-stone-600 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    {metric.population}
                  </div>
                </div>

                {/* 5. Source domains */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Source domains
                  </div>
                  <div className="text-stone-600 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    {metric.sourceDomains}
                  </div>
                </div>

                {/* 8. Permissions */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Permissions
                  </div>
                  <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5 whitespace-pre-line">
                    {metric.permissions}
                  </div>
                </div>
              </div>

              {/* Column 3 */}
              <div className="flex flex-col divide-y divide-stone-200">
                {/* 3. Numerator / denominator */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Numerator / denominator
                  </div>
                  <div className="text-stone-600 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    {metric.numeratorDenominator}
                  </div>
                </div>

                {/* 6. Freshness */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Freshness
                  </div>
                  <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5 whitespace-pre-line">
                    {metric.freshness}
                  </div>
                </div>

                {/* 9. Owner · change policy */}
                <div className="px-5 pt-3 pb-4 flex flex-col gap-1 min-h-[92px]">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    Owner · change policy
                  </div>
                  <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5 whitespace-pre-line">
                    {metric.ownerPolicy}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Card Strip: Public page notice */}
            <div className="px-5 py-4 border-t border-stone-200 flex items-center gap-2.5">
              <div className="px-1.5 py-0.5 bg-[#FAF5EE] rounded-[5px] border border-stone-300 flex items-center justify-center">
                <span className="text-stone-700 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  Public page
                </span>
              </div>
              <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5">
                Example UI labels may appear, but never fabricated counts.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Principle Callout Banner */}
        <div className="w-full px-5 py-4 bg-[#FAF5EE] rounded-2xl border border-stone-300 flex flex-col justify-start items-start">
          <p className="text-stone-900 text-base leading-6 font-['Geist']">
            <span className="font-semibold text-stone-950">
              Silent semantic drift is release-blocking.
            </span>{" "}
            <span className="font-normal text-stone-800">
              Historical reports keep the definition version used at generation, or clearly show that they were recomputed under a new definition.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
