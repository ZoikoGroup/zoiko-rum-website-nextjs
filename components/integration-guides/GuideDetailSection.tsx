"use client";

import React, { useState } from "react";

type GuideTabType =
  | "Overview"
  | "Prerequisites"
  | "Sequence"
  | "Mappings"
  | "Failure path"
  | "Readiness";

interface GuideOverviewRow {
  block: string;
  shownWhen: string;
  sourceRule: string;
}

const GUIDE_OVERVIEW_ROWS: GuideOverviewRow[] = [
  {
    block: "Guide identity",
    shownWhen: "Approved title",
    sourceRule: "No invented connector or system name",
  },
  {
    block: "Applicability",
    shownWhen: "Source-established",
    sourceRule: "Never inferred from category similarity",
  },
  {
    block: "Architecture",
    shownWhen: "Conceptual, owner-labelled",
    sourceRule: "No unsourced endpoint or flow",
  },
  {
    block: "Security / privacy",
    shownWhen: "Approved handoffs",
    sourceRule: "No credentials in public copy",
  },
  {
    block: "Related sources",
    shownWhen: "Canonical links",
    sourceRule: "Owner stays authoritative",
  },
] as const;

export default function GuideDetailSection() {
  const [activeTab, setActiveTab] = useState<GuideTabType>("Overview");

  const tabs: GuideTabType[] = [
    "Overview",
    "Prerequisites",
    "Sequence",
    "Mappings",
    "Failure path",
    "Readiness",
  ];

  return (
    <section
      id="guide-detail"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                GUIDE DETAIL
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Problem, prerequisites, <br />
              architecture, sequence <br />
              <span className="text-[#0E5A44]">— and owners.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Pattern names, prerequisites, sequences and mappings stay
            unpopulated until controlled sources establish them[cite: 16].
          </p>
        </div>

        {/* Master Guide Detail Card */}
        <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-8">
          {/* Breadcrumb Path & Title Header */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-mono font-medium text-[#6B7280]">
              Integration Guides / Sync records / [Guide title] 1
            </span>

            <h3 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              [Guide title] 1
            </h3>

            {/* Metadata Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-mono text-[#4B5563] bg-gray-100 border border-black/10 px-3 py-1 rounded-full">
                Guide ID · [stable id]
              </span>
              <span className="text-[11px] font-mono text-[#4B5563] bg-gray-100 border border-black/10 px-3 py-1 rounded-full">
                Applies to · [source-defined context]
              </span>
              <span className="text-[11px] font-mono font-bold text-[#0E5A44] bg-[#E1EDE8] border border-black/5 px-3 py-1 rounded-full">
                Current
              </span>
              <span className="text-[11px] font-mono text-[#6B7280] bg-gray-100 border border-black/10 px-3 py-1 rounded-full">
                Reviewed · [date]
              </span>
            </div>
          </div>

          {/* Sub-navigation Tabs */}
          <div className="flex items-center gap-6 sm:gap-8 border-b border-black/10 overflow-x-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-xs sm:text-sm font-semibold transition-colors relative cursor-pointer shrink-0 ${
                    isActive
                      ? "text-[#111827]"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0E5A44]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Dynamic Tab Content (Overview Table) */}
          {activeTab === "Overview" && (
            <div className="w-full overflow-x-auto rounded-2xl border border-black/10 bg-white">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-black/10 text-[10px] font-mono font-bold tracking-widest text-[#6B7280] bg-[#F6F4EF]">
                    <th className="py-3.5 px-5 w-[30%]">BLOCK</th>
                    <th className="py-3.5 px-5 w-[35%]">SHOWN WHEN</th>
                    <th className="py-3.5 px-5 w-[35%]">SOURCE RULE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 text-xs sm:text-[13px]">
                  {GUIDE_OVERVIEW_ROWS.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-mono font-bold text-[#111827] bg-[#FAF9F6]">
                        {row.block}
                      </td>
                      <td className="py-3.5 px-5 text-[#4B5563] font-normal">
                        {row.shownWhen}
                      </td>
                      <td className="py-3.5 px-5 text-[#4B5563] font-normal">
                        {row.sourceRule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab !== "Overview" && (
            <div className="py-12 text-center text-xs font-mono text-[#6B7280]">
              [Displaying {activeTab.toLowerCase()} specifications for [Guide
              title] 1]
            </div>
          )}

          {/* Bottom Action Footer Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-black/10">
            <a
              href="#docs"
              className="px-4 py-2 rounded-xl bg-white border border-black/10 text-xs font-semibold text-[#111827] hover:bg-gray-50 transition-colors shadow-2xs"
            >
              API Documentation
            </a>
            <a
              href="#webhooks"
              className="px-4 py-2 rounded-xl bg-white border border-black/10 text-xs font-semibold text-[#111827] hover:bg-gray-50 transition-colors shadow-2xs"
            >
              Webhooks
            </a>
            <a
              href="#status"
              className="px-4 py-2 rounded-xl bg-white border border-black/10 text-xs font-semibold text-[#111827] hover:bg-gray-50 transition-colors shadow-2xs"
            >
              API Status
            </a>
            <a
              href="#security"
              className="px-4 py-2 rounded-xl bg-white border border-black/10 text-xs font-semibold text-[#111827] hover:bg-gray-50 transition-colors shadow-2xs"
            >
              Security
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
