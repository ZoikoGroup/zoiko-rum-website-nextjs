"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, Filter, ArrowRight } from "lucide-react";

type DemoEvent = {
  id: string;
  time: string;
  category: "APPROVAL" | "CONTRACT" | "ACCEPTANCE" | "PAYMENT";
  badgeColor: string;
  title: string;
  actor: string;
  authority: string;
  object: string;
  source: string;
  summary: string;
  status: string;
};

const DEMO_EVENTS: DemoEvent[] = [
  {
    id: "e1",
    time: "10:42",
    category: "APPROVAL",
    badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
    title: "Scope v4 approved",
    actor: "Legal Approver",
    authority: "Legal review role · Policy Profile P-17",
    object: "Scope v4 · Engagement 1042",
    source: "Approval Workflows",
    summary:
      "The Legal Approver approved Scope v4 under the legal review role required by Policy Profile P-17.",
    status: "Approved",
  },
  {
    id: "e2",
    time: "11:03",
    category: "CONTRACT",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
    title: "Agreement v4 executed",
    actor: "Buyer + Firm",
    authority: "Signatures complete · Mutually binding execution",
    object: "Master Agreement v4 & SOW-1",
    source: "Contract Execution",
    summary:
      "Dual cryptographic signatures recorded for Master Agreement v4 and governing statement of work.",
    status: "Executed",
  },
  {
    id: "e3",
    time: "15:26",
    category: "ACCEPTANCE",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    title: "Milestone 2 accepted",
    actor: "Budget Owner",
    authority: "Commercial acceptance threshold · SOW Section 4.2",
    object: "Deliverable 2 · Regulatory Gap Analysis",
    source: "Delivery Governance",
    summary:
      "Milestone deliverables accepted following stakeholder validation and compliance sign-off.",
    status: "Accepted",
  },
  {
    id: "e4",
    time: "15:27",
    category: "PAYMENT",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    title: "Release state reference updated",
    actor: "System / provider ref",
    authority: "Automated trigger per Milestone 2 acceptance",
    object: "Payment Reference PR-9821 · Escrow Milestone 2",
    source: "Payment Protection",
    summary:
      "Escrow release reference transitioned to settlement status in synchronized payment protection ledger.",
    status: "Settled",
  },
];

export default function AuditReportingProductView() {
  const [selectedId, setSelectedId] = useState<string>("e1");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [materialOnly, setMaterialOnly] = useState<boolean>(true);

  const selectedEvent = DEMO_EVENTS.find((e) => e.id === selectedId) || DEMO_EVENTS[0];

  const filteredEvents = DEMO_EVENTS.filter((e) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      e.title.toLowerCase().includes(q) ||
      e.actor.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    );
  });

  return (
    <section id="product-audit-view" className="w-full bg-[#F6F4EE] py-16 lg:py-24 border-b border-stone-200/80">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col justify-start items-start gap-12 lg:gap-14">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <div className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Product audit view
              </div>
            </div>
            <div className="flex flex-col">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                One engagement,
              </h2>
              <div className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                fully inspectable.
              </div>
            </div>
          </div>
          <div className="max-w-[656px] lg:mb-1">
            <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6">
              Search the demo events and select one to see its<br className="hidden sm:inline" />
              actor, authority, object and source.
            </p>
          </div>
        </div>

        {/* 2-Column Main Workspace */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Visual Photography Cards (Stacked 340px and 260px) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Top Photo Card */}
            <div className="w-full h-[300px] sm:h-[340px] relative bg-stone-200 rounded-3xl overflow-hidden shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)] border border-stone-300/60">
              <Image
                src="/images/audit-and-reporting/image (29).png"
                alt="Engagement team collaborating"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 419px"
              />
            </div>

            {/* Bottom Photo Card */}
            <div className="w-full h-[220px] sm:h-[260px] relative bg-stone-200 rounded-3xl overflow-hidden shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)] border border-stone-300/60">
              <Image
                src="/images/audit-and-reporting/image (30).png"
                alt="Governance stakeholder"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 419px"
              />
            </div>
          </div>

          {/* Right Column: Interactive Audit View Panel */}
          <div className="lg:col-span-8 bg-white rounded-3xl shadow-[0px_30px_70px_-30px_rgba(15,21,27,0.18),0px_1px_2px_0px_rgba(15,21,27,0.05)] border border-stone-300/80 overflow-hidden flex flex-col">
            {/* Panel Window Top Bar */}
            <div className="w-full px-4 sm:px-5 py-3.5 bg-[#F8F7F4] border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                </div>
                <div className="text-gray-900 text-sm font-semibold font-['Geist']">
                  Engagement: Advisory / 1042
                </div>
                <div className="px-1.5 py-0.5 bg-[#FAF5EE] rounded-[5px] border border-stone-300 text-stone-700 text-[10px] font-['Geist_Mono'] uppercase tracking-wide">
                  Demo data
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMaterialOnly(!materialOnly)}
                  className={`px-2.5 py-1 rounded-md border text-xs font-['Geist_Mono'] tracking-tight transition-colors cursor-pointer ${
                    materialOnly
                      ? "bg-teal-800 text-white border-teal-800"
                      : "bg-white text-gray-600 border-stone-300 hover:bg-stone-50"
                  }`}
                >
                  Material only
                </button>
                <button
                  type="button"
                  className="px-3 py-1 bg-white rounded-lg border border-stone-300 text-gray-900 text-xs font-['Geist'] hover:bg-stone-50 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Export</span>
                </button>
              </div>
            </div>

            {/* Panel Search & Filters Bar */}
            <div className="w-full px-4 py-3.5 border-b border-stone-200 flex items-center gap-2.5 bg-white">
              <div className="flex-1 min-w-[200px] h-10 px-3 bg-white rounded-xl border border-stone-300 flex items-center gap-2.5">
                <Search className="w-4 h-4 text-stone-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search events… try “contract” or “Budget”"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-['Geist'] text-gray-900 placeholder-stone-400 focus:outline-none"
                />
              </div>
              <button
                type="button"
                className="h-10 px-3.5 bg-white rounded-[10px] border border-stone-300 flex items-center gap-1.5 text-xs text-gray-800 font-['Geist'] hover:bg-stone-50 transition-colors shrink-0 cursor-pointer"
              >
                <Filter className="w-3.5 h-3.5 text-gray-700" />
                <span>Filters</span>
              </button>
            </div>

            {/* Split Event List & Inspector Details */}
            <div className="w-full grid grid-cols-1 md:grid-cols-12 min-h-[440px] divide-y md:divide-y-0 md:divide-x divide-stone-200">
              {/* Event List (Left 7 columns on md) */}
              <div className="md:col-span-7 p-3 flex flex-col gap-1.5">
                <div className="px-2.5 pt-1.5 pb-1 text-stone-500 text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                  Oct 01 · times in [org timezone]
                </div>
                {filteredEvents.map((evt) => {
                  const isSelected = evt.id === selectedId;
                  return (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => setSelectedId(evt.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 cursor-pointer ${
                        isSelected
                          ? "bg-[#EAF3F1] border border-[#B9D7D2] shadow-xs"
                          : "bg-transparent hover:bg-stone-50 border border-transparent"
                      }`}
                    >
                      <div className="w-12 text-stone-600 text-xs font-['Geist_Mono'] shrink-0">
                        {evt.time}
                      </div>
                      <div className="px-1.5 py-1 bg-white rounded-md border border-stone-300 text-gray-800 text-[10px] font-['Geist_Mono'] uppercase tracking-wide shrink-0">
                        {evt.category}
                      </div>
                      <div className="flex-1 min-w-0 pl-2">
                        <div className="text-sm font-semibold font-['Geist'] text-gray-900 truncate">
                          {evt.title}
                        </div>
                        <div className="text-xs font-normal font-['Geist'] text-stone-500 mt-0.5 truncate">
                          {evt.actor}
                        </div>
                      </div>
                    </button>
                  );
                })}

                {filteredEvents.length === 0 && (
                  <div className="p-8 text-center text-stone-500 text-sm font-['Geist']">
                    No events match "{searchQuery}"
                  </div>
                )}
              </div>

              {/* Event Inspector (Right 5 columns on md) */}
              <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-white">
                <div className="flex flex-col gap-4">
                  {/* Category + Status Badges */}
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded-md border border-stone-300 text-gray-900 text-[10px] font-['Geist_Mono'] uppercase tracking-wide">
                      {selectedEvent.category}
                    </span>
                    <span className="px-2 py-0.5 bg-[#EAF3F1] rounded-md border border-[#B9D7D2] text-teal-800 text-xs font-['Geist_Mono'] tracking-tight font-medium">
                      {selectedEvent.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold font-['Geist'] text-gray-900 leading-snug">
                    {selectedEvent.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm font-normal font-['Geist'] text-gray-700 leading-relaxed">
                    {selectedEvent.summary}
                  </p>

                  {/* Metadata Specs List */}
                  <div className="flex flex-col gap-3 pt-2">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-normal font-['Geist_Mono'] uppercase tracking-wide text-stone-400">
                        Actor
                      </span>
                      <span className="text-xs font-['Geist_Mono'] uppercase tracking-wide text-gray-800">
                        {selectedEvent.actor}
                      </span>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-normal font-['Geist_Mono'] uppercase tracking-wide text-stone-400">
                        Authority
                      </span>
                      <span className="text-xs font-['Geist_Mono'] uppercase tracking-wide text-gray-800 leading-snug">
                        {selectedEvent.authority}
                      </span>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-normal font-['Geist_Mono'] uppercase tracking-wide text-stone-400">
                        Object
                      </span>
                      <span className="text-xs font-['Geist_Mono'] uppercase tracking-wide text-gray-800">
                        {selectedEvent.object}
                      </span>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-normal font-['Geist_Mono'] uppercase tracking-wide text-stone-400">
                        Source
                      </span>
                      <span className="text-xs font-['Geist_Mono'] uppercase tracking-wide text-gray-800">
                        {selectedEvent.source}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Inspect Evidence Button */}
                <div className="pt-5 border-t border-stone-200 mt-6">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-gray-900 hover:text-teal-800 text-sm font-semibold font-['Geist'] transition-colors group cursor-pointer"
                  >
                    <span>Inspect evidence</span>
                    <ArrowRight className="w-4 h-4 text-teal-800 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
