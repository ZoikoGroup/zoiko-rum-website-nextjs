"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";

export default function EveryActiveEngagementSourceLinked() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStage, setSelectedStage] = useState("All stages");
  const [selectedEvidence, setSelectedEvidence] = useState("Any evidence");

  const engagements = [
    {
      requirement: "External specialist requirement",
      version: "v2 · Finance advisory",
      team: "Finance team",
      professional: "Example profile",
      stage: "Approval",
      policy: "Action required",
      policyStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      approvals: "Stage 2 · pending",
      contract: "SOW v4 · draft",
      payment: "Not funded",
      evidence: "Partial",
      evidenceStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      action: "Resolve blocker",
      actionStyle: "text-[#0A6660] hover:underline font-semibold",
    },
    {
      requirement: "Data platform review",
      version: "v1 · Technology",
      team: "Operations",
      professional: "Example firm",
      stage: "Contract",
      policy: "Pass",
      policyStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      approvals: "Approved",
      contract: "SOW v2 · executed",
      payment: "Funded",
      evidence: "Ready",
      evidenceStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      action: "Open source record",
      actionStyle: "text-[#0A6660] hover:underline font-semibold",
    },
    {
      requirement: "Market entry study",
      version: "v3 · Strategy",
      team: "Strategy team",
      professional: "[Masked]",
      stage: "Qualification",
      policy: "Not evaluated",
      policyStyle: "bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]",
      approvals: "Not required",
      contract: "—",
      payment: "—",
      evidence: "Restricted",
      evidenceStyle: "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]",
      action: "Request access",
      actionStyle: "text-[#0A6660] hover:underline font-semibold",
    },
    {
      requirement: "Regulatory advisory",
      version: "v2 · Legal",
      team: "Legal",
      professional: "Example profile",
      stage: "Delivery",
      policy: "Pass",
      policyStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      approvals: "Approved",
      contract: "SOW v5 · executed",
      payment: "Release pending",
      evidence: "Ready",
      evidenceStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      action: "Open source record",
      actionStyle: "text-[#0A6660] hover:underline font-semibold",
    },
    {
      requirement: "Process redesign",
      version: "v1 · Operations",
      team: "Program office",
      professional: "Example firm",
      stage: "Sourcing",
      policy: "Not evaluated",
      policyStyle: "bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]",
      approvals: "Not required",
      contract: "—",
      payment: "—",
      evidence: "Stale",
      evidenceStyle: "bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]",
      action: "Refresh",
      actionStyle: "text-[#0A6660] hover:underline font-semibold",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                PROCUREMENT WORKSPACE · PRODUCT PROOF
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Every active engagement,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                source-linked.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            A permissioned read model — not a BI dashboard and not a second
            source of truth. Synthetic data.
          </p>
        </div>

        {/* Main Table Container Card */}
        <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col w-full">
          {/* Table Search & Filter Toolbar */}
          <div className="p-6 border-b border-[#E6E2D8] flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Search Input Box */}
            <div className="relative w-full lg:max-w-md">
              <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search requirements..."
                className="w-full bg-white border border-[#E6E2D8] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A6660]"
              />
            </div>

            {/* Filter Dropdowns & Timestamp Status */}
            <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end flex-wrap">
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="bg-white border border-[#E6E2D8] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] font-medium focus:outline-none focus:border-[#0A6660]"
              >
                <option value="All stages">All stages</option>
                <option value="Approval">Approval</option>
                <option value="Contract">Contract</option>
                <option value="Qualification">Qualification</option>
                <option value="Delivery">Delivery</option>
                <option value="Sourcing">Sourcing</option>
              </select>

              <select
                value={selectedEvidence}
                onChange={(e) => setSelectedEvidence(e.target.value)}
                className="bg-white border border-[#E6E2D8] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] font-medium focus:outline-none focus:border-[#0A6660]"
              >
                <option value="Any evidence">Any evidence</option>
                <option value="Ready">Ready</option>
                <option value="Partial">Partial</option>
                <option value="Restricted">Restricted</option>
                <option value="Stale">Stale</option>
              </select>

              {/* Timestamp Indicator */}
              <div className="flex items-center gap-2 font-mono text-[10px] text-[#777777] bg-[#F7F5F0] px-3 py-2 rounded-xl border border-[#E6E2D8]">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                Data as of [timestamp]
              </div>
            </div>
          </div>

          {/* Table Data Grid */}
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="border-b border-[#E6E2D8] font-mono text-[9px] uppercase tracking-wider text-[#777777]">
                  <th className="py-4 px-6 font-semibold">REQUIREMENT</th>
                  <th className="py-4 px-4 font-semibold">TEAM</th>
                  <th className="py-4 px-4 font-semibold">
                    PROFESSIONAL / FIRM
                  </th>
                  <th className="py-4 px-4 font-semibold">STAGE</th>
                  <th className="py-4 px-4 font-semibold">POLICY</th>
                  <th className="py-4 px-4 font-semibold">APPROVALS</th>
                  <th className="py-4 px-4 font-semibold">CONTRACT</th>
                  <th className="py-4 px-4 font-semibold">PAYMENT</th>
                  <th className="py-4 px-4 font-semibold">EVIDENCE</th>
                  <th className="py-4 px-6 font-semibold">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE9] text-xs">
                {engagements.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-[#F9F8F5]/60 transition-colors"
                  >
                    {/* Requirement & Version */}
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-semibold text-[#1A1A1A]">
                          {item.requirement}
                        </span>
                        <span className="text-[10px] text-[#777777] font-mono mt-0.5">
                          {item.version}
                        </span>
                      </div>
                    </td>

                    {/* Team */}
                    <td className="py-4 px-4 text-[#555555] font-medium whitespace-nowrap">
                      {item.team}
                    </td>

                    {/* Professional / Firm */}
                    <td className="py-4 px-4 text-[#555555] font-medium whitespace-nowrap">
                      {item.professional}
                    </td>

                    {/* Stage */}
                    <td className="py-4 px-4 text-[#1A1A1A] font-semibold whitespace-nowrap">
                      {item.stage}
                    </td>

                    {/* Policy Badge */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium border ${item.policyStyle}`}
                      >
                        {item.policy}
                      </span>
                    </td>

                    {/* Approvals */}
                    <td className="py-4 px-4 text-[#555555] whitespace-nowrap">
                      {item.approvals}
                    </td>

                    {/* Contract */}
                    <td className="py-4 px-4 text-[#555555] whitespace-nowrap">
                      {item.contract}
                    </td>

                    {/* Payment */}
                    <td className="py-4 px-4 text-[#555555] whitespace-nowrap">
                      {item.payment}
                    </td>

                    {/* Evidence Badge */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium border ${item.evidenceStyle}`}
                      >
                        {item.evidence}
                      </span>
                    </td>

                    {/* Action Button */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <button
                        type="button"
                        className={`cursor-pointer ${item.actionStyle}`}
                      >
                        {item.action}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
