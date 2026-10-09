"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";

type MetricKey = "engagements" | "approvals" | "changes" | "exceptions";

type MetricDef = {
  key: MetricKey;
  label: string;
  value: string;
  badge: string;
  definition: string;
  population: string;
  timeWindow: string;
  sourceDomains: string;
};

const METRIC_DEFS: Record<MetricKey, MetricDef> = {
  engagements: {
    key: "engagements",
    label: "Governed engagements",
    value: "—",
    badge: "Reserved · definition pending approval",
    definition: "Engagements under an active policy profile during the window.",
    population: "Permitted engagements in scope; exclusions stated.",
    timeWindow: "Report period · event time",
    sourceDomains: "Contracts · Policy Engine",
  },
  approvals: {
    key: "approvals",
    label: "Approval decisions",
    value: "—",
    badge: "Reserved · definition pending approval",
    definition: "Final decision events on approval requests evaluated by authorized roles.",
    population: "All formal approval requests resolved within the report timeframe.",
    timeWindow: "Report period · event time",
    sourceDomains: "Approval Workflows · Delegation Matrix",
  },
  changes: {
    key: "changes",
    label: "Material changes",
    value: "—",
    badge: "Reserved · definition pending approval",
    definition: "Executed amendments, statements of work revisions and scope modifications.",
    population: "Change orders impacting milestone criteria, budget or terms.",
    timeWindow: "Report period · event time",
    sourceDomains: "Contracts & SOW · Version Control",
  },
  exceptions: {
    key: "exceptions",
    label: "Exceptions / disputes",
    value: "—",
    badge: "Reserved · definition pending approval",
    definition: "Governed policy waivers and formal milestone disputes under formal review.",
    population: "All exception dossiers and active dispute mediation items.",
    timeWindow: "Report period · event time",
    sourceDomains: "Policy Engine · Dispute Resolution Framework",
  },
};

const ENGAGEMENTS_TABLE = [
  {
    id: "ENG-1042",
    title: "Regulatory Advisory",
    status: "In delivery",
    statusType: "pending",
    contract: "v4 executed",
    approvals: "Complete",
    approvalsType: "complete",
    changes: "CO-3 pending",
    evidence: "Partial · 1 category unavailable",
    evidenceType: "pending",
  },
  {
    id: "ENG-1057",
    title: "Data Platform Build",
    status: "Complete",
    statusType: "complete",
    contract: "v2 executed",
    approvals: "Complete",
    approvalsType: "complete",
    changes: "None",
    evidence: "Complete for configured categories",
    evidenceType: "complete",
  },
  {
    id: "ENG-1063",
    title: "Market Entry Study",
    status: "Blocked",
    statusType: "blocked",
    contract: "v1 in review",
    approvals: "Pending",
    approvalsType: "pending",
    changes: "None",
    evidence: "Not yet generated",
    evidenceType: "neutral",
  },
];

export default function AuditReportingWorkspace() {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("engagements");
  const metric = METRIC_DEFS[selectedMetric];

  return (
    <section id="organization-reporting-workspace" className="w-full bg-white py-20 lg:py-28 border-t border-b border-stone-200">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col justify-start items-start gap-12 lg:gap-14">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <div className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Organization reporting workspace
              </div>
            </div>

            <div className="flex flex-col">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                Analyze governed
              </h2>
              <div className="flex items-baseline flex-wrap">
                <span className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                  activity&nbsp;
                </span>
                <span className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                  across engagements.
                </span>
              </div>
            </div>
          </div>

          <div className="max-w-[656px] lg:mb-1">
            <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6">
              A read model over authoritative records. It never<br className="hidden sm:inline" />
              creates or changes operational state. Select a metric<br className="hidden sm:inline" />
              to see its definition.
            </p>
          </div>
        </div>

        {/* Workspace Card */}
        <div className="w-full bg-white rounded-3xl shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] border border-stone-300 flex flex-col justify-start items-center overflow-hidden pb-6">
          {/* Card Window Top Bar */}
          <div className="w-full px-5 py-4 bg-[#F8F7F4] border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-gray-900 text-base font-semibold font-['Geist']">
                Audit &amp; Reporting / Organization view
              </span>
              <span className="px-1.5 py-0.5 bg-[#FAF5EE] rounded-[5px] border border-stone-300 text-stone-700 text-[10px] font-['Geist_Mono'] uppercase tracking-wide">
                Example UI
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="h-9 px-3 bg-white rounded-[10px] border border-stone-300 flex items-center gap-1 text-xs text-gray-800 font-['Geist'] hover:bg-stone-50 transition-colors cursor-pointer"
              >
                <span>Date: Q3 2026</span>
                <span className="text-[10px] text-stone-500">▾</span>
              </button>
              <button
                type="button"
                className="h-9 px-3 bg-white rounded-[10px] border border-stone-300 flex items-center gap-1 text-xs text-gray-800 font-['Geist'] hover:bg-stone-50 transition-colors cursor-pointer"
              >
                <span>Program: All</span>
                <span className="text-[10px] text-stone-500">▾</span>
              </button>
              <button
                type="button"
                className="h-9 px-3 bg-white rounded-[10px] border border-stone-300 flex items-center gap-1 text-xs text-gray-800 font-['Geist'] hover:bg-stone-50 transition-colors cursor-pointer"
              >
                <span>Business unit: All</span>
                <span className="text-[10px] text-stone-500">▾</span>
              </button>
              <button
                type="button"
                className="h-9 px-3 bg-white rounded-lg border border-stone-300 flex items-center text-xs text-gray-900 font-['Geist'] hover:bg-stone-50 transition-colors cursor-pointer"
              >
                Save view
              </button>
            </div>
          </div>

          {/* Metadata Sub-bar */}
          <div className="w-full px-5 py-2.5 border-b border-stone-200 flex flex-wrap items-center gap-6 bg-white">
            <span className="text-stone-500 text-xs font-normal font-['Geist_Mono']">
              Data as of: [timestamp, timezone]
            </span>
            <span className="text-stone-500 text-xs font-normal font-['Geist_Mono']">
              Refresh: [mode from registry]
            </span>
            <span className="text-stone-500 text-xs font-normal font-['Geist_Mono']">
              Sources: Contracts · Approvals · Payment refs
            </span>
          </div>

          {/* 4 Clickable Metric Summary Cards */}
          <div className="w-full px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(Object.keys(METRIC_DEFS) as MetricKey[]).map((key) => {
              const item = METRIC_DEFS[key];
              const isSelected = selectedMetric === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedMetric(key)}
                  className={`w-full p-4 rounded-2xl flex flex-col justify-start items-start gap-2 text-left transition-all cursor-pointer relative ${
                    isSelected
                      ? "bg-white border border-teal-800 shadow-[0px_0px_0px_3px_rgba(10,102,96,0.12)]"
                      : "bg-white border border-stone-200 hover:border-stone-300"
                  }`}
                >
                  <div className="w-full flex items-center justify-between">
                    <span className="text-gray-800 text-sm font-normal font-['Geist']">
                      {item.label}
                    </span>
                    <Info className="w-3.5 h-3.5 text-teal-800 shrink-0" />
                  </div>
                  <div className="text-stone-400 text-4xl font-medium font-['Geist'] leading-[52px]">
                    {item.value}
                  </div>
                  <div className="text-stone-500 text-xs font-normal font-['Geist_Mono']">
                    {item.badge}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Metric Definition Banner */}
          <div className="w-[calc(100%-40px)] mx-5 p-4 bg-[#EAF3F1] rounded-2xl border border-[#B9D7D2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-teal-800 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                Definition
              </span>
              <p className="text-teal-900 text-xs font-normal font-['Geist_Mono'] leading-relaxed">
                {metric.definition}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-teal-800 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                Population
              </span>
              <p className="text-teal-900 text-xs font-normal font-['Geist_Mono'] leading-relaxed">
                {metric.population}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-teal-800 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                Time window
              </span>
              <p className="text-teal-900 text-xs font-normal font-['Geist_Mono'] leading-relaxed">
                {metric.timeWindow}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-teal-800 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                Source domains
              </span>
              <p className="text-teal-900 text-xs font-normal font-['Geist_Mono'] leading-relaxed">
                {metric.sourceDomains}
              </p>
            </div>
          </div>

          {/* Side-by-Side Charts Row */}
          <div className="w-full px-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {/* Left Chart: Approval activity over time */}
            <div className="p-4 bg-white rounded-2xl border border-stone-200 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-900 text-sm font-semibold font-['Geist']">
                  Approval activity over time
                </span>
                <span className="px-1.5 py-0.5 bg-[#FAF5EE] rounded-[5px] border border-stone-300 text-stone-700 text-[10px] font-['Geist_Mono'] uppercase tracking-wide">
                  Illustrative shape · no data
                </span>
              </div>

              {/* Bar graph bars */}
              <div className="w-full h-36 px-1 border-b border-stone-200 flex items-end gap-2 pt-2 pb-0">
                <div className="flex-1 h-14 bg-[#EAF3F1] rounded-t-md border-t border-l border-r border-[#B9D7D2]" />
                <div className="flex-1 h-20 bg-[#EAF3F1] rounded-t-md border-t border-l border-r border-[#B9D7D2]" />
                <div className="flex-1 h-16 bg-[#EAF3F1] rounded-t-md border-t border-l border-r border-[#B9D7D2]" />
                <div className="flex-1 h-24 bg-[#EAF3F1] rounded-t-md border-t border-l border-r border-[#B9D7D2]" />
                <div className="flex-1 h-20 bg-[#EAF3F1] rounded-t-md border-t border-l border-r border-[#B9D7D2]" />
                <div className="flex-1 h-28 bg-[#EAF3F1] rounded-t-md border-t border-l border-r border-[#B9D7D2]" />
              </div>

              <p className="text-stone-500 text-xs font-normal font-['Geist'] leading-5">
                Every chart has an equivalent accessible table and drills through to the filtered records.
              </p>
            </div>

            {/* Right Chart: Exceptions by category */}
            <div className="p-4 bg-white rounded-2xl border border-stone-200 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-900 text-sm font-semibold font-['Geist']">
                  Exceptions by category
                </span>
                <span className="px-1.5 py-0.5 bg-[#FAF5EE] rounded-[5px] border border-stone-300 text-stone-700 text-[10px] font-['Geist_Mono'] uppercase tracking-wide">
                  Illustrative
                </span>
              </div>

              {/* Category Progress Bars */}
              <div className="flex flex-col gap-2.5 py-1">
                <div className="flex items-center gap-4">
                  <span className="w-20 text-stone-500 text-xs font-normal font-['Geist'] shrink-0">
                    Jurisdiction
                  </span>
                  <div className="flex-1 h-3 bg-stone-100 rounded-md overflow-hidden">
                    <div className="w-[65%] h-full bg-[#D1C7BD] rounded-md" />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="w-20 text-stone-500 text-xs font-normal font-['Geist'] shrink-0">
                    Evidence
                  </span>
                  <div className="flex-1 h-3 bg-stone-100 rounded-md overflow-hidden">
                    <div className="w-[42%] h-full bg-[#D1C7BD] rounded-md" />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="w-20 text-stone-500 text-xs font-normal font-['Geist'] shrink-0">
                    Authority
                  </span>
                  <div className="flex-1 h-3 bg-stone-100 rounded-md overflow-hidden">
                    <div className="w-[28%] h-full bg-[#D1C7BD] rounded-md" />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="w-20 text-stone-500 text-xs font-normal font-['Geist'] shrink-0">
                    Commercial
                  </span>
                  <div className="flex-1 h-3 bg-stone-100 rounded-md overflow-hidden">
                    <div className="w-[20%] h-full bg-[#D1C7BD] rounded-md" />
                  </div>
                </div>
              </div>

              <p className="text-stone-500 text-xs font-normal font-['Geist'] leading-5">
                Explicit counts and states — no composite risk score.
              </p>
            </div>
          </div>

          {/* Engagements Summary Table */}
          <div className="w-[calc(100%-40px)] mx-5 rounded-2xl border border-stone-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm font-['Geist'] border-collapse">
                <thead className="bg-[#F8F7F4] border-b border-stone-200 text-xs font-medium font-['Geist_Mono'] text-stone-500 uppercase">
                  <tr>
                    <th className="py-3 px-3.5">Engagement</th>
                    <th className="py-3 px-3.5">Status</th>
                    <th className="py-3 px-3.5">Contract</th>
                    <th className="py-3 px-3.5">Approvals</th>
                    <th className="py-3 px-3.5">Changes</th>
                    <th className="py-3 px-3.5">Evidence</th>
                    <th className="py-3 px-3.5 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {ENGAGEMENTS_TABLE.map((row) => (
                    <tr key={row.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="py-3.5 px-3.5 text-gray-900">
                        <span className="font-semibold">{row.id}</span>
                        <span className="font-normal"> · {row.title}</span>
                      </td>
                      <td className="py-3.5 px-3.5">
                        {row.statusType === "complete" && (
                          <span className="px-2 py-0.5 bg-[#EAF3F1] rounded-md border border-[#B9D7D2] text-[#0D9488] text-xs font-['Geist_Mono']">
                            {row.status}
                          </span>
                        )}
                        {row.statusType === "pending" && (
                          <span className="px-2 py-0.5 bg-[#FAF5EE] rounded-md border border-stone-300 text-stone-700 text-xs font-['Geist_Mono']">
                            {row.status}
                          </span>
                        )}
                        {row.statusType === "blocked" && (
                          <span className="px-2 py-0.5 bg-rose-50 rounded-md border border-rose-200 text-rose-700 text-xs font-['Geist_Mono']">
                            {row.status}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3.5 text-sm font-normal text-gray-900">
                        {row.contract}
                      </td>
                      <td className="py-3.5 px-3.5">
                        {row.approvalsType === "complete" ? (
                          <span className="px-2 py-0.5 bg-[#EAF3F1] rounded-md border border-[#B9D7D2] text-[#0D9488] text-xs font-['Geist_Mono']">
                            {row.approvals}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-[#FAF5EE] rounded-md border border-stone-300 text-stone-700 text-xs font-['Geist_Mono']">
                            {row.approvals}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3.5 text-sm font-normal text-gray-900">
                        {row.changes}
                      </td>
                      <td className="py-3.5 px-3.5">
                        {row.evidenceType === "complete" && (
                          <span className="px-2 py-0.5 bg-[#EAF3F1] rounded-md border border-[#B9D7D2] text-[#0D9488] text-xs font-['Geist_Mono']">
                            {row.evidence}
                          </span>
                        )}
                        {row.evidenceType === "pending" && (
                          <span className="px-2 py-0.5 bg-[#FAF5EE] rounded-md border border-stone-300 text-stone-700 text-xs font-['Geist_Mono']">
                            {row.evidence}
                          </span>
                        )}
                        {row.evidenceType === "neutral" && (
                          <span className="px-2 py-0.5 bg-white rounded-md border border-stone-300 text-stone-500 text-xs font-['Geist_Mono']">
                            {row.evidence}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3.5 text-right">
                        <button
                          type="button"
                          className="text-[#0D9488] hover:text-teal-900 text-sm font-medium font-['Geist'] transition-colors cursor-pointer"
                        >
                          Inspect events
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
