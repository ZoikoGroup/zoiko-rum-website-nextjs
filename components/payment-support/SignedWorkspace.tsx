"use client";
import React, { useState } from "react";
import { Check, Circle } from "lucide-react";

interface CaseStateButton {
  id: string;
  label: string;
}

const CASE_STATES: CaseStateButton[] = [
  { id: "not-needed", label: "Not needed" },
  { id: "draft", label: "Draft" },
  { id: "submitted", label: "Submitted" },
  { id: "triaged", label: "Triaged" },
  { id: "awaiting-user", label: "Awaiting user" },
  { id: "awaiting-owner", label: "Awaiting owner" },
  { id: "awaiting-provider", label: "Awaiting provider" },
  { id: "resolved", label: "Resolved" },
  { id: "closed", label: "Closed" },
  { id: "security-restricted", label: "Security-restricted" },
];

export default function SignedWorkspace() {
  const [selectedStateId, setSelectedStateId] = useState<string>("submitted");
  const [reason, setReason] = useState<string>("");
  const [details, setDetails] = useState<string>("");

  return (
    <section
      id="signed-workspace"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SIGNED-IN PAYMENT SUPPORT WORKSPACE
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
              Context attached.{" "}
              <span className="text-[#0E5A44]">No restart from zero.</span>
            </h2>
          </div>

          <div className="text-xs text-[#6B7280] font-normal max-w-xs leading-relaxed pb-2">
            Demo — create a structured case; the safe context packet attaches
            automatically.
          </div>
        </div>

        {/* Main Workspace Card Container */}
        <div className="bg-white rounded-[32px] border border-black/10 shadow-sm overflow-hidden flex flex-col">
          {/* Top Panel: Header Portion (#F7F5F0) */}
          <div className="bg-[#F7F5F0] p-6 sm:p-8 border-b border-black/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#111827] mb-3">
                  Example engagement - Platform build
                </h3>
                <div className="grid grid-cols-3 gap-8 text-xs">
                  <div>
                    <span className="text-[#6B7280] block mb-0.5">Role</span>
                    <span className="font-semibold text-[#111827]">Buyer</span>
                  </div>
                  <div>
                    <span className="text-[#6B7280] block mb-0.5">Context</span>
                    <span className="font-semibold text-[#111827] font-mono">
                      ENG—•••• · M2 · SOW v4
                    </span>
                  </div>
                  <div>
                    <span className="text-[#6B7280] block mb-0.5">
                      Source as of
                    </span>
                    <span className="font-semibold text-[#111827] font-mono">
                      [timestamp]
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[10px] font-bold px-3 py-1 rounded tracking-wider uppercase font-mono">
                  ILLUSTRATIVE
                </span>
              </div>
            </div>

            {/* Existing Case Indicator */}
            <div className="mt-6">
              <span className="text-xs text-[#6B7280] block mb-1">
                Existing case
              </span>
              <span className="text-sm font-bold text-[#111827]">None</span>
            </div>
          </div>

          {/* Progress / Stages Track Portion (White BG) */}
          <div className="bg-white p-6 sm:p-8 border-b border-black/10">
            <div className="relative pt-2 pb-2">
              {/* Connecting Line */}
              <div className="absolute top-[22px] left-6 right-6 h-[2px] bg-[#EAD3B9]" />

              <div className="relative grid grid-cols-3 gap-4">
                {/* Stage 1: Funding (Confirmed) */}
                <div className="flex flex-col items-start">
                  <div className="w-6 h-6 rounded-full bg-[#0E5A44] text-white flex items-center justify-center z-10 mb-2 shadow-xs">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs font-bold text-[#111827] mb-1">
                    Funding
                  </span>
                  <span className="bg-[#E1EDE8] text-[#0E5A44] border border-[#C5DED5] text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono">
                    Confirmed
                  </span>
                </div>

                {/* Stage 2: Release (Approval required) */}
                <div className="flex flex-col items-center sm:items-start">
                  <div className="w-6 h-6 rounded-full bg-[#F5ECE0] border-2 border-[#855B14] text-[#855B14] flex items-center justify-center z-10 mb-2 shadow-xs">
                    <Circle className="w-2 h-2 fill-current" />
                  </div>
                  <span className="text-xs font-bold text-[#111827] mb-1">
                    Release
                  </span>
                  <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono">
                    Approval required
                  </span>
                </div>

                {/* Stage 3: Payout (Not started) */}
                <div className="flex flex-col items-end sm:items-start">
                  <div className="w-6 h-6 rounded-full bg-white border-2 border-black/20 text-[#6B7280] flex items-center justify-center z-10 mb-2 shadow-xs">
                    <Circle className="w-2 h-2 fill-current text-gray-300" />
                  </div>
                  <span className="text-xs font-bold text-[#111827] mb-1">
                    Payout
                  </span>
                  <span className="bg-gray-100 text-[#6B7280] border border-black/10 text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono">
                    Not started
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Panel: 3 Columns (Issue Summary, Create a Case, Case States) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-black/10 bg-white">
            {/* Column 1: Issue Summary (4 Cols) */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-6">
                  ISSUE SUMMARY
                </span>

                <div className="flex flex-col divide-y divide-black/5 text-xs sm:text-sm">
                  <div className="py-3.5 flex items-center justify-between">
                    <span className="text-[#6B7280]">Category</span>
                    <span className="font-semibold text-[#111827]">
                      Release
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between">
                    <span className="text-[#6B7280]">Stage</span>
                    <span className="font-semibold text-[#111827]">
                      Release · M2 v4
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between">
                    <span className="text-[#6B7280]">Owner</span>
                    <span className="font-semibold text-[#111827]">
                      Releases
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-3">
                  SELF-SERVICE
                </span>
                <button className="bg-white hover:bg-gray-50 border border-black/15 text-[#111827] text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-2xs">
                  Open the approval request
                </button>
              </div>
            </div>

            {/* Column 2: Create a Case (4 Cols) */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-6">
                  CREATE A CASE
                </span>

                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#111827] mb-1.5">
                      Reason
                    </label>
                    <select
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full bg-white border border-black/15 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#374151] focus:outline-none focus:border-[#0E5A44]"
                    >
                      <option value="">Select a reason...</option>
                      <option value="approval-pending">
                        Release approval pending
                      </option>
                      <option value="delayed-funding">
                        Funding wire delayed
                      </option>
                      <option value="incorrect-milestone">
                        Milestone scope discrepancy
                      </option>
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold text-[#111827]">
                        Details
                      </label>
                      <span className="text-[10px] text-[#9CA3AF] font-mono">
                        optional · 500 max
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Describe what you expected. Never include passwords or full card/bank details."
                      className="w-full bg-white border border-black/15 rounded-xl p-3 text-xs sm:text-sm text-[#374151] focus:outline-none focus:border-[#0E5A44] resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <button className="w-full bg-[#9CA3AF] hover:bg-[#89909E] text-white text-xs sm:text-sm font-semibold py-3 rounded-xl transition-colors shadow-xs">
                  Submit case
                </button>
              </div>
            </div>

            {/* Column 3: Case States (#FCFBF9 Background) (4 Cols) */}
            <div className="lg:col-span-4 p-6 sm:p-8 bg-[#FCFBF9] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-6">
                  CASE STATES
                </span>

                {/* State Buttons Flex Grid */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {CASE_STATES.map((state) => {
                    const isSelected = state.id === selectedStateId;
                    return (
                      <button
                        key={state.id}
                        onClick={() => setSelectedStateId(state.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 border ${
                          isSelected
                            ? "bg-[#111827] text-white border-[#111827] shadow-xs"
                            : "bg-white text-[#374151] border-black/15 hover:border-black/30"
                        }`}
                      >
                        {state.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status Notice Box */}
              <div className="bg-[#E1EDE8] border border-[#C5DED5] text-[#0E5A44] rounded-2xl p-4 text-xs leading-relaxed font-medium">
                Accepted by support. No promise that the financial state
                changed.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
