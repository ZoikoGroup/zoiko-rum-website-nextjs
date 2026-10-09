"use client";

import React, { useState } from "react";
import { Check, Undo2, X, HelpCircle } from "lucide-react";

export default function ApprovalWorkflowsDecisionPacket() {
  const [decisionState, setDecisionState] = useState<"pending" | "approved" | "returned" | "rejected">("pending");

  return (
    <section id="decision-packet" className="w-full bg-[#F4F3EF] py-20 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              DECISION PACKET · APPROVER WORKSPACE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                Everything needed to <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  decide — in one place.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6 pb-[0.63px]">
                Approvers see context, diffs, and authority boundaries. Decisions submitted against
                outdated revisions are automatically prevented.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Decision Workspace Card */}
        <div className="w-full bg-white rounded-3xl shadow-[0px_50px_80px_-50px_rgba(15,21,27,0.35)] outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start overflow-hidden">
          {/* Top Bar */}
          <div className="w-full px-6 py-4 bg-stone-100 border-b border-stone-300 flex flex-wrap justify-between items-center gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="text-gray-900 text-base font-bold font-['Geist'] leading-7">
                Contract Approval · Contract v4 + SOW v2
              </div>
              <div className="px-2 pt-[3px] pb-1 bg-orange-100 rounded-md outline outline-1 outline-offset-[-1px] outline-orange-200 flex items-center">
                <span className="text-yellow-800 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                  {decisionState === "approved" ? "Approved" : "In Review"}
                </span>
              </div>
              <div className="px-1.5 py-0.5 bg-orange-100 rounded-[5px] outline outline-1 outline-offset-[-1px] outline-orange-200 flex items-center">
                <span className="text-yellow-800 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  INTERACTIVE PREVIEW
                </span>
              </div>
            </div>
            <div className="text-gray-600 text-xs font-normal font-['Geist_Mono'] leading-5">
              Assigned to Elena Vance (Legal)
            </div>
          </div>

          {/* 3 Columns Grid */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-300">
            {/* Column 1: Engagement Context (3 cols) */}
            <div className="lg:col-span-3 p-6 flex flex-col gap-3">
              <div className="text-zinc-500 text-xs font-semibold font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                ENGAGEMENT CONTEXT
              </div>

              {/* Engagement & Object */}
              <div className="px-3.5 py-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col gap-1">
                <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  ENGAGEMENT &amp; OBJECT
                </div>
                <div className="text-gray-900 text-sm font-bold font-['Geist'] leading-5">
                  External Finance Advisory
                  <br />
                  Contract v4 + SOW v2 ·
                  <br />
                  Requester: D. Miller
                </div>
              </div>

              {/* Service Provider */}
              <div className="px-3.5 py-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col gap-1">
                <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  SERVICE PROVIDER
                </div>
                <div className="text-gray-900 text-sm font-bold font-['Geist'] leading-5">
                  Stratton Global Consulting LLC
                  <br />
                  Verified Tier 1 Enterprise Firm
                </div>
              </div>

              {/* Commercial Scope */}
              <div className="px-3.5 pt-2.5 pb-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col gap-1">
                <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  COMMERCIAL SCOPE
                </div>
                <div className="text-gray-900 text-sm font-bold font-['Geist'] leading-5">
                  $145,000 USD Total Fee Cap
                  <br />
                  Cost Center: CC-FIN-4802
                </div>
              </div>
            </div>

            {/* Column 2: Required Decision & Version Diff (6 cols) */}
            <div className="lg:col-span-6 p-6 flex flex-col gap-3">
              <div className="text-zinc-500 text-xs font-semibold font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                REQUIRED DECISION &amp; VERSION DIFF
              </div>

              {/* Why approval is required */}
              <div className="px-3.5 pt-2.5 pb-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col gap-1">
                <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  WHY APPROVAL IS REQUIRED
                </div>
                <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5">
                  Policy Profile{" "}
                  <span className="font-semibold">Regulated Advisory v6</span>{" "}
                  requires explicit legal concurrence for custom indemnification caps.
                </div>
              </div>

              {/* Material Changes Table */}
              <div className="px-3.5 pt-2.5 pb-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col">
                <div className="pb-1 text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  MATERIAL CHANGES · V3 → V4
                </div>

                {/* Fee Cap */}
                <div className="py-1.5 border-b border-stone-300 flex items-center justify-between text-xs">
                  <div className="w-28 text-zinc-500 font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    FEE CAP
                  </div>
                  <div className="flex-1 text-gray-600 line-through font-['Geist_Mono'] tracking-wide">
                    $120,000
                  </div>
                  <div className="flex-1 text-zinc-800 font-semibold font-['Geist_Mono'] tracking-wide">
                    $145,000
                  </div>
                </div>

                {/* Liability */}
                <div className="py-1.5 border-b border-stone-300 flex items-center justify-between text-xs">
                  <div className="w-28 text-zinc-500 font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    LIABILITY
                  </div>
                  <div className="flex-1 text-gray-600 line-through font-['Geist_Mono'] tracking-wide">
                    1X FEES
                  </div>
                  <div className="flex-1 text-zinc-800 font-semibold font-['Geist_Mono'] tracking-wide">
                    2X FEES (STANDARD)
                  </div>
                </div>

                {/* Delivery */}
                <div className="py-1.5 flex items-center justify-between text-xs">
                  <div className="w-28 text-zinc-500 font-normal font-['Geist_Mono'] uppercase tracking-wide">
                    DELIVERY
                  </div>
                  <div className="flex-1 text-gray-600 line-through font-['Geist_Mono'] tracking-wide">
                    OCT 15
                  </div>
                  <div className="flex-1 text-zinc-800 font-semibold font-['Geist_Mono'] tracking-wide">
                    OCT 31
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-2.5">
                <button
                  onClick={() => setDecisionState("approved")}
                  className={`min-h-11 px-4 pt-2 pb-2.5 rounded-[10px] text-sm font-semibold font-['Geist'] leading-6 cursor-pointer transition-colors ${
                    decisionState === "approved"
                      ? "bg-emerald-700 text-white outline outline-1 outline-emerald-700"
                      : "bg-gray-900 hover:bg-black text-white outline outline-1 outline-gray-900"
                  }`}
                >
                  {decisionState === "approved" ? "✓ Approved" : "Approve Document"}
                </button>

                <button
                  onClick={() => setDecisionState("returned")}
                  className={`min-h-11 px-4 pt-2 pb-2.5 rounded-[10px] text-sm font-semibold font-['Geist'] leading-6 outline outline-1 outline-offset-[-1px] cursor-pointer transition-colors ${
                    decisionState === "returned"
                      ? "bg-orange-100 text-yellow-900 outline-orange-300"
                      : "bg-white hover:bg-stone-50 text-gray-900 outline-stone-300"
                  }`}
                >
                  Return for Changes
                </button>

                <button
                  onClick={() => setDecisionState("rejected")}
                  className={`min-h-11 px-4 pt-2 pb-2.5 rounded-[10px] text-sm font-semibold font-['Geist'] leading-6 outline outline-1 outline-offset-[-1px] cursor-pointer transition-colors ${
                    decisionState === "rejected"
                      ? "bg-rose-100 text-rose-900 outline-rose-300"
                      : "bg-white hover:bg-stone-50 text-gray-900 outline-stone-300"
                  }`}
                >
                  Reject Request
                </button>

                <button
                  onClick={() => alert("Context requested from project stakeholders")}
                  className="min-h-11 px-4 pt-2 pb-2.5 bg-white hover:bg-stone-50 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-300 text-gray-900 text-sm font-semibold font-['Geist'] leading-6 cursor-pointer transition-colors"
                >
                  Request Context
                </button>
              </div>

              {decisionState !== "pending" && (
                <div className="text-xs text-teal-800 bg-teal-50 px-3 py-2 rounded-md border border-teal-200 mt-1">
                  Simulation updated: Decision state recorded with cryptographic timestamp SHA256:8B4E...A91C.
                </div>
              )}
            </div>

            {/* Column 3: Route & Audit Trail (3 cols) */}
            <div className="lg:col-span-3 p-6 flex flex-col gap-3">
              <div className="text-zinc-500 text-xs font-semibold font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                ROUTE &amp; AUDIT TRAIL
              </div>

              {/* Trail Items */}
              <div className="flex flex-col gap-1.5">
                <div className="px-2 py-1 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-slate-300 flex justify-between items-center text-xs font-normal font-['Geist_Mono'] text-teal-800 tracking-tight">
                  <span>1. Procurement Lead</span>
                  <span>10:42 AM</span>
                </div>

                <div className="px-2 py-1 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-slate-300 flex justify-between items-center text-xs font-normal font-['Geist_Mono'] text-teal-800 tracking-tight">
                  <span>2a. Budget Owner</span>
                  <span>11:06 AM</span>
                </div>

                <div
                  className={`px-2 py-1 rounded-md outline outline-1 outline-offset-[-1px] flex justify-between items-center text-xs font-normal font-['Geist_Mono'] tracking-tight ${
                    decisionState === "approved"
                      ? "bg-slate-200 outline-slate-300 text-teal-800"
                      : "bg-orange-100 outline-orange-200 text-yellow-800"
                  }`}
                >
                  <span>2b. Legal (You)</span>
                  <span>{decisionState === "approved" ? "Approved" : "Pending"}</span>
                </div>

                <div className="px-2 py-1 bg-white rounded-md outline outline-1 outline-offset-[-1px] outline-stone-300 flex justify-between items-center text-xs font-normal font-['Geist_Mono'] text-gray-600 tracking-tight">
                  <span>3. Execution State</span>
                  <span>Queued</span>
                </div>
              </div>

              {/* Audit Signature Card */}
              <div className="pt-2">
                <div className="px-3.5 py-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col gap-1">
                  <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    AUDIT SIGNATURE
                  </div>
                  <div className="text-zinc-700 text-xs font-bold font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    SHA256:8B4E...A91C
                  </div>
                  <div className="text-gray-600 text-xs font-normal font-['Geist'] leading-4 pt-1">
                    Will record actor ID, authority role, timestamp &amp; version hash.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

