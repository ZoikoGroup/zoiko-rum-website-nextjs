"use client";

import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";

type EventFamily =
  | "All"
  | "Approval"
  | "Contract"
  | "Change"
  | "Acceptance"
  | "Payment ref"
  | "Exception"
  | "Administrative";

type StateView =
  | "Full access"
  | "Masked field"
  | "Restricted source"
  | "Partial ingestion"
  | "Stale projection"
  | "Corrected";

type TimelineItem = {
  id: string;
  date: string;
  time: string;
  family: EventFamily;
  badgeText: string;
  title: string;
  subtitle: string;
  actor: string;
  authority: string;
  object: string;
  reason: string;
  source: string;
  status: string;
  summary: string;
  codeId: string;
};

const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "e-co3",
    codeId: "e1",
    date: "Sep 29",
    time: "09:15",
    family: "Change",
    badgeText: "CHANGE",
    title: "Change order CO-3 submitted",
    subtitle: "Scope + timeline change · CO-3",
    actor: "Requester",
    authority: "Change Control Policy CC-04",
    object: "Change Order CO-3 · Engagement 1042",
    reason: "Additional regulatory jurisdiction compliance analysis requested.",
    source: "Change Management",
    status: "Submitted",
    summary:
      "Engagement requester initiated formal change order CO-3 adjusting delivery milestones and adding jurisdictional clauses.",
  },
  {
    id: "e-sc4",
    codeId: "e3",
    date: "Oct 01",
    time: "10:42",
    family: "Approval",
    badgeText: "APPROVAL",
    title: "Scope v4 approved",
    subtitle: "Policy P-17 · decision DR-882",
    actor: "Legal Approver",
    authority: "Legal review role · Policy Profile P-17",
    object: "Scope v4 · Engagement 1042",
    reason: "“Liability clause change confirmed.”",
    source: "Approval Workflows",
    status: "Approved",
    summary:
      "The Legal Approver approved Scope v4 under the legal review role required by Policy Profile P-17.",
  },
  {
    id: "e-ag4",
    codeId: "e4",
    date: "Oct 01",
    time: "11:03",
    family: "Contract",
    badgeText: "CONTRACT",
    title: "Agreement v4 executed",
    subtitle: "Signatures complete",
    actor: "Buyer + Firm",
    authority: "Corporate Signatory Delegation Schedule A",
    object: "Agreement v4 · Engagement 1042",
    reason: "Mutual bilateral electronic execution sealed.",
    source: "Contract Execution",
    status: "Executed",
    summary:
      "Bilateral digital signatures sealed by authorized corporate legal signatories.",
  },
  {
    id: "e-m2",
    codeId: "e5",
    date: "Oct 01",
    time: "15:26",
    family: "Acceptance",
    badgeText: "ACCEPTANCE",
    title: "Milestone 2 accepted",
    subtitle: "Acceptance evidence attached",
    actor: "Budget Owner",
    authority: "Commercial Acceptance Threshold · SOW-1",
    object: "Milestone 2 · Engagement 1042",
    reason: "All milestone deliverables verified compliant with quality gate.",
    source: "Delivery Governance",
    status: "Accepted",
    summary:
      "Budget Owner confirmed formal deliverable acceptance with supporting validation documents attached.",
  },
  {
    id: "e-pay",
    codeId: "e6",
    date: "Oct 01",
    time: "15:27",
    family: "Payment ref",
    badgeText: "PAYMENT",
    title: "Release state reference updated",
    subtitle: "Source: Payment Protection",
    actor: "System / provider ref",
    authority: "Automated Release Protocol PR-12",
    object: "Payment Reference PR-9821 · Escrow Milestone 2",
    reason: "Synchronized milestone release trigger following Milestone 2 acceptance.",
    source: "Payment Protection",
    status: "Settled",
    summary:
      "Escrow release reference transitioned to settlement status in synchronized payment protection ledger.",
  },
  {
    id: "e-ex12",
    codeId: "e7",
    date: "Oct 02",
    time: "09:30",
    family: "Exception",
    badgeText: "EXCEPTION",
    title: "Exception EX-12 requested",
    subtitle: "Jurisdiction requirement",
    actor: "Requester",
    authority: "Exception Waiver Dossier Policy EW-09",
    object: "Cross-border Jurisdiction Rider",
    reason: "Cross-border tax residency documentation required additional verification.",
    source: "Policy Engine",
    status: "Under Review",
    summary:
      "Exception EX-12 raised for cross-border jurisdiction rider; awaiting two-key legal concurrence.",
  },
];

export default function AuditReportingTimeline() {
  const [selectedFamily, setSelectedFamily] = useState<EventFamily>("All");
  const [selectedItemId, setSelectedItemId] = useState<string>("e-sc4");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [stateView, setStateView] = useState<StateView>("Full access");
  const [materialOnly, setMaterialOnly] = useState<boolean>(true);

  const families: EventFamily[] = [
    "All",
    "Approval",
    "Contract",
    "Change",
    "Acceptance",
    "Payment ref",
    "Exception",
    "Administrative",
  ];

  const stateViewOptions: StateView[] = [
    "Full access",
    "Masked field",
    "Restricted source",
    "Partial ingestion",
    "Stale projection",
    "Corrected",
  ];

  const filteredItems = TIMELINE_DATA.filter((item) => {
    if (selectedFamily !== "All" && item.family !== selectedFamily) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.actor.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectedItem =
    TIMELINE_DATA.find((item) => item.id === selectedItemId) || TIMELINE_DATA[1];

  // Group items by date
  const dateGroups: { [key: string]: TimelineItem[] } = {};
  filteredItems.forEach((item) => {
    if (!dateGroups[item.date]) {
      dateGroups[item.date] = [];
    }
    dateGroups[item.date].push(item);
  });

  return (
    <section id="engagement-audit-timeline" className="w-full bg-[#F6F4EE] py-16 lg:py-24 border-b border-stone-200/80">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col justify-start items-start gap-8">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <div className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Engagement audit timeline
              </div>
            </div>

            <div className="flex flex-col">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                Reconstruct one
              </h2>
              <div className="flex items-baseline flex-wrap">
                <span className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                  engagement,&nbsp;
                </span>
                <span className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                  event by event.
                </span>
              </div>
            </div>
          </div>

          <div className="max-w-[656px] lg:mb-1">
            <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6">
              Search, filter by event family, reveal operational<br className="hidden sm:inline" />
              events, and open any row for its evidence and lineage.
            </p>
          </div>
        </div>

        {/* Timeline Frame Card */}
        <div className="w-full bg-white rounded-3xl shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] border border-stone-300 overflow-hidden flex flex-col">
          {/* Top Bar */}
          <div className="w-full px-5 py-4 bg-[#F8F7F4] border-b border-stone-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="text-gray-900 text-base font-semibold font-['Geist']">
                Engagement 1042 · Regulatory Advisory
              </span>
              <span className="px-1.5 py-0.5 bg-[#FAF5EE] rounded-[5px] border border-stone-300 text-stone-700 text-[10px] font-['Geist_Mono'] uppercase tracking-wide">
                Demo
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Material Only Toggle */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMaterialOnly(!materialOnly)}
                  className={`w-10 h-6 p-[3px] rounded-xl flex items-center transition-colors cursor-pointer ${
                    materialOnly ? "bg-teal-700 justify-end" : "bg-stone-300 justify-start"
                  }`}
                  aria-label="Toggle material only"
                >
                  <div className="w-4 h-4 bg-white rounded-lg shadow-sm" />
                </button>
                <span className="text-gray-800 text-sm font-normal font-['Geist']">
                  Material only
                </span>
              </div>

              {/* Export Button */}
              <button
                type="button"
                className="px-3.5 py-2 bg-gray-900 hover:bg-black text-white text-xs font-semibold font-['Geist'] rounded-lg transition-colors cursor-pointer"
              >
                Export current view
              </button>
            </div>
          </div>

          {/* Search & Filter Dropdowns Bar */}
          <div className="w-full px-4 py-3.5 border-b border-stone-200 flex flex-wrap items-center gap-2.5 bg-white">
            <div className="flex-1 min-w-[220px] h-10 px-3 bg-white rounded-xl border border-stone-300 flex items-center gap-2.5">
              <Search className="w-4 h-4 text-stone-400 shrink-0" />
              <input
                type="text"
                placeholder="Search labels, IDs or actors…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm font-['Geist'] text-gray-900 placeholder-stone-400 focus:outline-none"
              />
            </div>

            <button
              type="button"
              className="h-9 px-3 bg-white rounded-[10px] border border-stone-300 flex items-center gap-1 text-xs text-gray-800 font-['Geist'] hover:bg-stone-50 transition-colors shrink-0 cursor-pointer"
            >
              <span>Actor</span>
              <span className="text-[10px] text-stone-500">▾</span>
            </button>
            <button
              type="button"
              className="h-9 px-3 bg-white rounded-[10px] border border-stone-300 flex items-center gap-1 text-xs text-gray-800 font-['Geist'] hover:bg-stone-50 transition-colors shrink-0 cursor-pointer"
            >
              <span>Object</span>
              <span className="text-[10px] text-stone-500">▾</span>
            </button>
            <button
              type="button"
              className="h-9 px-3 bg-white rounded-[10px] border border-stone-300 flex items-center gap-1 text-xs text-gray-800 font-['Geist'] hover:bg-stone-50 transition-colors shrink-0 cursor-pointer"
            >
              <span>Date</span>
              <span className="text-[10px] text-stone-500">▾</span>
            </button>
          </div>

          {/* Family Filters Row */}
          <div className="w-full px-5 py-3 border-b border-stone-200 flex items-center gap-1.5 flex-wrap bg-white">
            <span className="text-stone-400 text-xs font-normal font-['Geist_Mono'] uppercase tracking-wide mr-1">
              Family
            </span>
            {families.map((fam) => {
              const isActive = selectedFamily === fam;
              return (
                <button
                  key={fam}
                  type="button"
                  onClick={() => setSelectedFamily(fam)}
                  className={`h-8 px-3 rounded-full text-xs font-normal font-['Geist'] transition-colors cursor-pointer flex items-center justify-center ${
                    isActive
                      ? "bg-gray-900 text-white border border-gray-900"
                      : "bg-white text-gray-700 hover:bg-stone-50 border border-stone-300"
                  }`}
                >
                  {fam}
                </button>
              );
            })}
          </div>

          {/* Split Timeline Stream + Details Drawer */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[520px] divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
            {/* Left Timeline Stream (7 cols on lg) */}
            <div className="lg:col-span-7 p-3 sm:p-4 flex flex-col gap-4">
              {Object.keys(dateGroups).length === 0 ? (
                <div className="text-center py-12 text-gray-500 text-sm font-['Geist']">
                  No events found matching your filter criteria.
                </div>
              ) : (
                Object.keys(dateGroups).map((date) => (
                  <div key={date} className="flex flex-col gap-1.5">
                    <div className="px-2.5 pt-2 pb-1 text-stone-500 text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                      {date}
                    </div>

                    <div className="flex flex-col gap-1">
                      {dateGroups[date].map((item) => {
                        const isSelected = item.id === selectedItemId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedItemId(item.id)}
                            className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 cursor-pointer ${
                              isSelected
                                ? "bg-[#EAF3F1] border border-[#B9D7D2] shadow-xs"
                                : "bg-transparent hover:bg-stone-50 border border-transparent"
                            }`}
                          >
                            <div className="w-14 text-stone-600 text-xs font-['Geist_Mono'] shrink-0">
                              {item.time}
                            </div>
                            <div className="px-1.5 py-1 bg-white rounded-md border border-stone-300 text-gray-800 text-[10px] font-['Geist_Mono'] uppercase tracking-wide shrink-0">
                              {item.badgeText}
                            </div>
                            <div className="flex-1 min-w-0 pl-3">
                              <div className="text-sm font-semibold font-['Geist'] text-gray-900 truncate">
                                {item.title}
                              </div>
                              <div className="text-xs font-normal font-['Geist'] text-stone-500 mt-0.5 truncate">
                                {item.subtitle}
                              </div>
                            </div>
                            <div className="text-right text-stone-500 text-xs font-normal font-['Geist'] shrink-0 ml-2">
                              {item.actor}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right Details Drawer (5 cols on lg) */}
            <div className="lg:col-span-5 p-5 sm:p-6 bg-[#FAFAF8] flex flex-col justify-start gap-4">
              {/* Drawer Top Row */}
              <div className="w-full flex items-start justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-gray-900 text-lg font-semibold font-['Geist'] leading-snug">
                    {selectedItem.title}
                  </h3>
                  <div className="text-stone-500 text-xs font-normal font-['Geist_Mono']">
                    {selectedItem.codeId} · {selectedItem.date} {selectedItem.time} · {selectedItem.source}
                  </div>
                </div>
                <div className="px-2 py-1 bg-[#EAF3F1] rounded-md border border-[#B9D7D2] text-[#0D9488] text-xs font-['Geist_Mono'] font-medium shrink-0">
                  {selectedItem.status}
                </div>
              </div>

              {/* View As State Simulator */}
              <div className="flex flex-col gap-2 pt-1">
                <div className="inline-flex items-center gap-2">
                  <div className="w-4 h-px bg-teal-800" />
                  <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase tracking-widest">
                    View as state
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {stateViewOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setStateView(opt)}
                      className={`h-8 px-2 rounded-lg text-xs font-normal font-['Geist'] transition-colors cursor-pointer flex items-center justify-center text-center ${
                        stateView === opt
                          ? "bg-gray-900 text-white border border-gray-900"
                          : "bg-white text-gray-800 hover:bg-stone-50 border border-stone-200"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Structured Metadata Boxes */}
              <div className="flex flex-col gap-2.5 pt-1">
                {/* Summary Box */}
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex flex-col gap-1">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    Summary
                  </div>
                  <div className="text-stone-700 text-xs font-['Geist_Mono'] leading-relaxed">
                    {stateView === "Masked field"
                      ? "The [REDACTED] approved Scope v4 under the legal review role required by Policy Profile P-17."
                      : selectedItem.summary}
                  </div>
                </div>

                {/* Actor Box */}
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex flex-col gap-0.5">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    Actor
                  </div>
                  <div className="text-gray-900 text-xs font-['Geist_Mono'] uppercase tracking-wide font-medium">
                    {stateView === "Masked field" ? "●●●●●●●●" : selectedItem.actor}
                  </div>
                  <div className="text-stone-500 text-xs font-normal font-['Geist']">
                    · role at event time
                  </div>
                </div>

                {/* Object & Version Box */}
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex flex-col gap-0.5">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    Object &amp; version
                  </div>
                  <div className="text-gray-900 text-xs font-['Geist_Mono'] uppercase tracking-wide font-medium">
                    {selectedItem.object}
                  </div>
                </div>

                {/* Authority / Policy Box */}
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex flex-col gap-0.5">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    Authority / policy
                  </div>
                  <div className="text-gray-900 text-xs font-['Geist_Mono'] uppercase tracking-wide font-medium">
                    {selectedItem.authority}
                  </div>
                </div>

                {/* Reason / Comments Box */}
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex flex-col gap-0.5">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    Reason / comments
                  </div>
                  <div className="text-gray-900 text-xs font-['Geist_Mono'] tracking-wide">
                    {selectedItem.reason}
                  </div>
                </div>

                {/* Lineage Box */}
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex flex-col gap-0.5">
                  <div className="text-stone-400 text-[10px] font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    Lineage
                  </div>
                  <div className="text-stone-600 text-xs font-normal font-['Geist'] leading-relaxed">
                    Source:{" "}
                    <span className="text-gray-900 font-medium font-['Geist_Mono']">
                      {selectedItem.source}
                    </span>{" "}
                    · projection ingested [timestamp] ·{" "}
                    <span className="text-teal-700 font-medium font-['Geist_Mono']">
                      Current
                    </span>
                  </div>
                </div>
              </div>

              {/* Open Source Record Button */}
              <button
                type="button"
                className="w-full mt-2 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-semibold font-['Geist'] rounded-lg text-center transition-colors cursor-pointer"
              >
                Open source record
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Banner: No Hidden Authority */}
        <div className="w-full bg-[#EAF3F1] border border-[#B9D7D2] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center gap-3 sm:gap-6">
          <div className="text-teal-800 text-xs font-semibold font-['Geist_Mono'] uppercase tracking-wider shrink-0">
            No hidden authority
          </div>
          <div className="text-teal-950 text-sm font-normal font-['Geist'] leading-relaxed">
            Audit views describe why a decision occurred, but never infer authority from job title or AI. Authority derives from recorded permissions, approval configuration and policy context.
          </div>
        </div>
      </div>
    </section>
  );
}
