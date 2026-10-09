"use client";

import React, { useState } from "react";
import { Check, X, Undo2, HelpCircle, ShieldCheck } from "lucide-react";

export default function ApprovalWorkflowsDecisionPacket() {
  const [status, setStatus] = useState<"pending" | "approved" | "returned" | "rejected">("pending");

  return (
    <section id="decision-packet" className="w-full bg-[#F4F3EF] py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              DECISION PACKET · APPROVER WORKSPACE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold   leading-[1.1] tracking-tight">
                Everything needed to <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  decide — in one place.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal   leading-relaxed">
                Approvers see the governed object, precise redline diff, reason for required review, and supporting
                evidence. No hunting through emails or drive folders.
              </p>
            </div>
          </div>
        </div>

        {/* Workspace Card */}
        <div className="bg-white rounded-3xl outline outline-1 outline-stone-300 shadow-md overflow-hidden">
          {/* Top Bar */}
          <div className="px-6 sm:px-8 py-5 border-b border-stone-200 bg-stone-50/70 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-zinc-500 text-[11px] font-normal uppercase tracking-wider">
                DECISION REQUEST: REQ-2026-0884
              </span>
              <div className="text-gray-900 text-base sm:text-lg font-semibold   mt-0.5">
                SOW-2026-0884 Amendment #02 · Strategic Cloud Migration
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-stone-200/80 rounded-md text-gray-800 text-xs">
                Cost Center: CC-FIN-4802
              </div>
              <div className="px-3 py-1 bg-teal-50 border border-teal-200 text-teal-800 rounded-md text-xs font-medium">
                Quorum: Dual Authority
              </div>
            </div>
          </div>

          {/* Main Grid: Decision Content on Left (8 cols) + Audit Trail on Right (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
            {/* Left Content Column */}
            <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col gap-6">
              {/* Reason For Approval */}
              <div className="p-4 bg-stone-50 rounded-xl outline outline-1 outline-stone-300">
                <div className="text-zinc-500 text-[10px] font-normal uppercase tracking-wide">
                  WHY APPROVAL IS REQUIRED
                </div>
                <p className="text-gray-900 text-sm font-normal   mt-1 leading-relaxed">
                  Policy Profile <span className="font-semibold">Regulated Advisory v6</span> requires explicit legal
                  concurrence for custom indemnification caps exceeding standard rate schedules.
                </p>
              </div>

              {/* Material Changes Diff Table */}
              <div className="p-4 bg-white rounded-xl outline outline-1 outline-stone-300">
                <div className="text-zinc-500 text-[10px] font-normal uppercase tracking-wide mb-3">
                  MATERIAL CHANGES · V3 → V4
                </div>

                <div className="divide-y divide-stone-200 text-xs sm:text-sm">
                  {/* Fee Cap */}
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-zinc-500 uppercase tracking-wider w-28">FEE CAP</span>
                    <span className="text-gray-400 line-through">$120,000</span>
                    <span className="text-teal-800 font-semibold">$145,000 USD (+20.8%)</span>
                  </div>

                  {/* Liability */}
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-zinc-500 uppercase tracking-wider w-28">LIABILITY</span>
                    <span className="text-gray-400 line-through">1X FEES</span>
                    <span className="text-teal-800 font-semibold">2X FEES (STANDARD)</span>
                  </div>

                  {/* Delivery */}
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-zinc-500 uppercase tracking-wider w-28">DELIVERY</span>
                    <span className="text-gray-400 line-through">OCT 15, 2026</span>
                    <span className="text-teal-800 font-semibold">OCT 31, 2026 (+16 DAYS)</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setStatus("approved")}
                    className={`min-h-11 px-5 py-2.5 rounded-[10px] font-semibold   text-sm transition-all flex items-center gap-2 cursor-pointer ${
                      status === "approved"
                        ? "bg-emerald-600 text-white ring-2 ring-emerald-400"
                        : "bg-gray-900 hover:bg-black text-white"
                    }`}
                  >
                    <Check className="size-4" />
                    <span>{status === "approved" ? "Approved by You" : "Approve Document"}</span>
                  </button>

                  <button
                    onClick={() => setStatus("returned")}
                    className={`min-h-11 px-4 py-2.5 rounded-[10px] outline outline-1 outline-stone-300 font-semibold   text-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                      status === "returned"
                        ? "bg-amber-100 text-amber-900 outline-amber-300"
                        : "bg-white hover:bg-stone-50 text-gray-800"
                    }`}
                  >
                    <Undo2 className="size-4" />
                    <span>Return for Changes</span>
                  </button>

                  <button
                    onClick={() => setStatus("rejected")}
                    className={`min-h-11 px-4 py-2.5 rounded-[10px] outline outline-1 outline-stone-300 font-semibold   text-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                      status === "rejected"
                        ? "bg-rose-100 text-rose-900 outline-rose-300"
                        : "bg-white hover:bg-stone-50 text-gray-800"
                    }`}
                  >
                    <X className="size-4" />
                    <span>Reject Request</span>
                  </button>

                  <button className="min-h-11 px-4 py-2.5 rounded-[10px] outline outline-1 outline-stone-300 bg-white hover:bg-stone-50 font-semibold   text-sm text-gray-800 transition-colors flex items-center gap-1.5 cursor-pointer">
                    <HelpCircle className="size-4" />
                    <span>Request Context</span>
                  </button>
                </div>

                {status !== "pending" && (
                  <div className="text-xs text-teal-800 bg-teal-50 px-3 py-2 rounded-md border border-teal-200">
                    Decision simulated: Action recorded to immutable audit log with cryptographic timestamp.
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Route & Audit Trail */}
            <div className="lg:col-span-4 p-6 sm:p-8 bg-[#FAFAF8] flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wide">
                  ROUTE &amp; AUDIT TRAIL
                </div>

                <div className="space-y-2">
                  {/* Step 1 */}
                  <div className="px-3 py-2 bg-slate-200 border border-slate-300 rounded-md flex items-center justify-between text-xs">
                    <span className="text-teal-800 font-medium">1. Procurement Lead</span>
                    <span className="text-teal-800">10:42 AM</span>
                  </div>

                  {/* Step 2a */}
                  <div className="px-3 py-2 bg-slate-200 border border-slate-300 rounded-md flex items-center justify-between text-xs">
                    <span className="text-teal-800 font-medium">2a. Budget Owner</span>
                    <span className="text-teal-800">11:06 AM</span>
                  </div>

                  {/* Step 2b */}
                  <div className="px-3 py-2 bg-orange-100 border border-orange-200 rounded-md flex items-center justify-between text-xs">
                    <span className="text-yellow-800 font-semibold">2b. Legal (You)</span>
                    <span className="text-yellow-800 font-medium">
                      {status === "approved" ? "Approved" : "Pending"}
                    </span>
                  </div>

                  {/* Step 3 */}
                  <div className="px-3 py-2 bg-white border border-stone-300 rounded-md flex items-center justify-between text-xs">
                    <span className="text-gray-500">3. Execution State</span>
                    <span className="text-gray-500">Queued</span>
                  </div>
                </div>
              </div>

              {/* Audit Signature Card */}
              <div className="p-4 bg-white rounded-xl outline outline-1 outline-stone-300 flex flex-col gap-1.5 shadow-2xs">
                <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-normal uppercase tracking-wide">
                  <ShieldCheck className="size-3.5 text-teal-800" />
                  <span>AUDIT SIGNATURE</span>
                </div>
                <div className="text-gray-800 text-xs font-normal uppercase tracking-wider font-semibold">
                  SHA256:8B4E...A91C
                </div>
                <p className="text-gray-500 text-xs font-normal   leading-snug mt-1">
                  Will record actor ID, authority role, timestamp &amp; version hash.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
