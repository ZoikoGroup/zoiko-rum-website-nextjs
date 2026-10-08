"use client";

import React from "react";
import { Check, Database } from "lucide-react";

export default function ApprovalWorkflowsPlan() {
  return (
    <section id="approval-plan" className="w-full bg-white py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              APPROVAL PLAN
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold   leading-[1.1] tracking-tight">
                The resolved route <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  for one specific decision.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal   leading-relaxed">
                Policy determines whether an approval is needed. Approval Workflows resolves who must decide, in what
                order, and under what conditions.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Stages Sequence + Fallback Strip */}
          <div className="lg:col-span-7 bg-[#FBFBFA] rounded-3xl outline outline-1 outline-stone-300 overflow-hidden shadow-xs">
            <div className="p-6 sm:p-7 flex flex-col gap-3.5">
              {/* Stage 1: Completed */}
              <div className="p-4 bg-white rounded-2xl outline outline-1 outline-stone-300 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="size-11 rounded-xl bg-slate-200 border border-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="size-5 text-teal-800 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 text-base font-semibold  ">
                      Stage 1: Procurement Validation
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm font-normal   mt-1">
                      Sequential · Procurement approval role · Approved by Sarah Jenkins (10:42 AM)
                    </p>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 bg-slate-200 border border-slate-300 text-teal-800 text-xs rounded-md font-medium">
                  Completed
                </span>
              </div>

              {/* Stage 2: Active (Dual Quorum) */}
              <div className="p-4 bg-white rounded-2xl outline outline-2 outline-gray-900 shadow-md flex items-start justify-between gap-4 relative">
                <div className="flex items-start gap-4">
                  <div className="size-11 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center shrink-0 mt-0.5 text-yellow-800 font-bold text-sm">
                    02
                  </div>
                  <div>
                    <h3 className="text-gray-900 text-base font-semibold  ">
                      Stage 2: Budget Owner &amp; Legal Review
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm font-normal   mt-1">
                      Parallel — all required · Robert Chen approved (11:06 AM); Elena Vance in review
                    </p>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 bg-orange-100 border border-orange-200 text-yellow-800 text-xs rounded-md font-medium">
                  1 of 2 Complete
                </span>
              </div>

              {/* Stage 3: Upcoming */}
              <div className="p-4 bg-white rounded-2xl outline outline-1 outline-stone-300 flex items-start justify-between gap-4 opacity-80">
                <div className="flex items-start gap-4">
                  <div className="size-11 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0 mt-0.5 text-gray-500 text-sm font-medium">
                    03
                  </div>
                  <div>
                    <h3 className="text-gray-900 text-base font-semibold  ">
                      Stage 3: Execution Readiness Checkpoint
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm font-normal   mt-1">
                      System state checkpoint · Signals Contracts to open signature execution
                    </p>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 bg-stone-100 border border-stone-200 text-gray-600 text-xs rounded-md font-medium">
                  Upcoming
                </span>
              </div>
            </div>

            {/* Bottom 3 Principles / Fallback strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-300 border-t border-stone-300 bg-stone-100/70 p-5 sm:p-6">
              <div className="pb-4 md:pb-0 md:pr-4 flex flex-col gap-1">
                <span className="text-zinc-500 text-xs font-bold   uppercase tracking-wider">
                  FALLBACK
                </span>
                <p className="text-gray-900 text-sm font-normal   leading-snug">
                  Authorized delegate where active
                </p>
              </div>

              <div className="py-4 md:py-0 md:px-4 flex flex-col gap-1">
                <span className="text-zinc-500 text-xs font-bold   uppercase tracking-wider">
                  ESCALATION
                </span>
                <p className="text-gray-900 text-sm font-normal   leading-snug">
                  Reminder → escalation contact. Never auto-approves.
                </p>
              </div>

              <div className="pt-4 md:pt-0 md:pl-4 flex flex-col gap-1">
                <span className="text-zinc-500 text-xs font-bold   uppercase tracking-wider">
                  REAPPROVAL
                </span>
                <p className="text-gray-900 text-sm font-normal   leading-snug">
                  Material contract change invalidates prior approval.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Stage 2 Detail Dark Card + Recorded Metadata */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Dark Card */}
            <div className="bg-[#111822] rounded-3xl p-6 sm:p-7 text-white border border-slate-800 shadow-lg">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-4 h-px bg-emerald-300" />
                <span className="text-emerald-300 text-xs font-normal uppercase tracking-widest">
                  STAGE 2 DETAIL
                </span>
              </div>

              <h3 className="text-white text-xl font-semibold   mb-4">
                Budget Owner &amp; Legal Review
              </h3>

              <div className="space-y-2.5">
                <div className="p-3 bg-gray-900/90 rounded-xl border border-slate-800">
                  <div className="text-gray-400 text-[10px] font-normal uppercase tracking-wider">
                    ROUTING MODE
                  </div>
                  <div className="text-white text-sm font-medium   mt-0.5">
                    Parallel · All Required
                  </div>
                </div>

                <div className="p-3 bg-gray-900/90 rounded-xl border border-slate-800">
                  <div className="text-gray-400 text-[10px] font-normal uppercase tracking-wider">
                    REQUIRED AUTHORITY
                  </div>
                  <div className="text-white text-sm font-medium   mt-0.5">
                    Cost Center Lead + Corporate Counsel
                  </div>
                </div>

                <div className="p-3 bg-gray-900/90 rounded-xl border border-slate-800">
                  <div className="text-gray-400 text-[10px] font-normal uppercase tracking-wider">
                    COMPLETION RULE
                  </div>
                  <div className="text-white text-sm font-medium   mt-0.5">
                    Both parties must record positive approval
                  </div>
                </div>

                <div className="p-3 bg-gray-900/90 rounded-xl border border-slate-800">
                  <div className="text-gray-400 text-[10px] font-normal uppercase tracking-wider">
                    CURRENT STATUS
                  </div>
                  <div className="text-white text-sm font-medium   mt-0.5">
                    1 Approved, 1 Pending
                  </div>
                </div>
              </div>
            </div>

            {/* Explanatory Info Card */}
            <div className="bg-white rounded-2xl outline outline-1 outline-stone-300 p-5 flex flex-col gap-1.5 shadow-2xs">
              <div className="flex items-center gap-2 text-gray-900 text-sm font-bold  ">
                <Database className="size-4 text-teal-800" />
                <span>Every Approval Plan Records:</span>
              </div>
              <p className="text-gray-600 text-sm font-normal   leading-relaxed">
                Request ID, Subject &amp; Version Hash, Rule Inputs, Plan Version, Step Sequence, Approver Roles,
                Evidence Pointers, and Downstream Triggers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
