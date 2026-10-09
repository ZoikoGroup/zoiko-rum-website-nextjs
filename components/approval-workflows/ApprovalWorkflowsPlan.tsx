"use client";

import React from "react";
import { Check } from "lucide-react";

export default function ApprovalWorkflowsPlan() {
  return (
    <section id="approval-plan" className="w-full bg-white py-24 border-t border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-12">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              APPROVAL PLAN
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                The resolved route <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  for one specific decision.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6">
                An Approval Plan is derived from policy rules and engagement context,
                then frozen for the request. Material changes trigger a re-plan.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Stages Sequence + Fallback Strip */}
          <div className="lg:col-span-7 bg-white rounded-3xl shadow-[0px_40px_70px_-40px_rgba(15,21,27,0.25)] outline outline-1 outline-offset-[-1px] outline-stone-300 overflow-hidden flex flex-col justify-start items-start">
            {/* Top Bar */}
            <div className="w-full px-6 py-4 bg-stone-100 border-b border-stone-300 flex flex-wrap justify-between items-center gap-3">
              <div className="flex flex-col justify-start items-start">
                <div className="text-gray-900 text-base font-bold font-['Geist'] leading-7">
                  Approval Plan · Plan Version 3
                </div>
                <div className="text-gray-600 text-xs font-normal font-['Geist'] leading-5">
                  Derived from Regulated Advisory v6 &amp; Spend Control v2
                </div>
              </div>
              <div className="px-2 pt-[3px] pb-1 bg-orange-100 rounded-md outline outline-1 outline-offset-[-1px] outline-orange-200 flex items-center">
                <span className="text-yellow-800 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                  In progress · Stage 2 Active
                </span>
              </div>
            </div>

            {/* Stages Content */}
            <div className="w-full p-6 flex flex-col justify-start items-start gap-3">
              {/* Stage 1: Procurement Validation */}
              <div className="w-full p-3.5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex items-center justify-between gap-3.5">
                <div className="flex items-center gap-3.5">
                  <div className="size-11 py-3 bg-slate-200 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 flex items-center justify-center shrink-0">
                    <Check className="size-4 text-teal-800 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="text-gray-900 text-base font-semibold font-['Geist'] leading-6">
                      Stage 1: Procurement Validation
                    </div>
                    <div className="text-gray-600 text-xs font-normal font-['Geist'] leading-5">
                      Sequential · Procurement approval role · Approved by Sarah Jenkins (10:42 AM)
                    </div>
                  </div>
                </div>
                <div className="px-2 pt-[3px] pb-1 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-slate-300 shrink-0">
                  <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                    Completed
                  </span>
                </div>
              </div>

              {/* Stage 2: Budget Owner & Legal Review (Active) */}
              <div className="w-full p-3.5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-gray-900 shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,1.00)] flex items-center justify-between gap-3.5">
                <div className="flex items-center gap-3.5">
                  <div className="size-11 py-3 bg-orange-100 rounded-xl outline outline-1 outline-offset-[-1px] outline-orange-200 flex items-center justify-center shrink-0">
                    <span className="text-yellow-800 text-xs font-normal font-['Geist_Mono'] leading-5">
                      02
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="text-gray-900 text-base font-semibold font-['Geist'] leading-6">
                      Stage 2: Budget Owner &amp; Legal Review
                    </div>
                    <div className="text-gray-600 text-xs font-normal font-['Geist'] leading-5">
                      Parallel — all required · Robert Chen approved (11:06 AM); Elena Vance in review
                    </div>
                  </div>
                </div>
                <div className="px-2 pt-[3px] pb-1 bg-orange-100 rounded-md outline outline-1 outline-offset-[-1px] outline-orange-200 shrink-0">
                  <span className="text-yellow-800 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                    1 of 2 Complete
                  </span>
                </div>
              </div>

              {/* Stage 3: Execution Readiness Checkpoint */}
              <div className="w-full p-3.5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex items-center justify-between gap-3.5">
                <div className="flex items-center gap-3.5">
                  <div className="size-11 py-3 rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex items-center justify-center shrink-0">
                    <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-5">
                      03
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="text-gray-900 text-base font-semibold font-['Geist'] leading-6">
                      Stage 3: Execution Readiness Checkpoint
                    </div>
                    <div className="text-gray-600 text-xs font-normal font-['Geist'] leading-5">
                      System state checkpoint · Signals Contracts to open signature execution
                    </div>
                  </div>
                </div>
                <div className="px-2 pt-[3px] pb-1 bg-white rounded-md outline outline-1 outline-offset-[-1px] outline-stone-300 shrink-0">
                  <span className="text-gray-600 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                    Upcoming
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom 3 Principles / Fallback strip */}
            <div className="w-full px-6 py-4 bg-stone-100 border-t border-stone-300 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col justify-start items-start gap-1">
                <div className="text-zinc-500 text-xs font-bold font-['Geist'] uppercase leading-5">
                  FALLBACK
                </div>
                <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5">
                  Authorized delegate where active
                </div>
              </div>

              <div className="flex flex-col justify-start items-start gap-1">
                <div className="text-zinc-500 text-xs font-bold font-['Geist'] uppercase leading-5">
                  ESCALATION
                </div>
                <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5">
                  Reminder → escalation contact. Never auto-approves.
                </div>
              </div>

              <div className="flex flex-col justify-start items-start gap-1">
                <div className="text-zinc-500 text-xs font-bold font-['Geist'] uppercase leading-5">
                  REAPPROVAL
                </div>
                <div className="text-gray-900 text-sm font-normal font-['Geist'] leading-5">
                  Material contract change invalidates prior approval.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Stage 2 Detail Dark Card + Recorded Metadata */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Dark Card */}
            <div className="p-6 bg-neutral-900 rounded-3xl flex flex-col justify-start items-start gap-3.5 text-white">
              <div className="flex items-center gap-2.5 pb-1">
                <div className="w-4 h-px bg-emerald-200" />
                <span className="text-emerald-200 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                  STAGE 2 DETAIL
                </span>
              </div>

              <div className="text-white text-xl font-semibold font-['Geist'] leading-9">
                Budget Owner &amp; Legal Review
              </div>

              <div className="w-full flex flex-col gap-2.5">
                <div className="px-3 pt-3 pb-4 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex flex-col gap-1">
                  <div className="text-gray-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    ROUTING MODE
                  </div>
                  <div className="text-white text-sm font-normal font-['Geist'] leading-5">
                    Parallel · All Required
                  </div>
                </div>

                <div className="p-3 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex flex-col gap-1">
                  <div className="text-gray-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    REQUIRED AUTHORITY
                  </div>
                  <div className="text-white text-sm font-normal font-['Geist'] leading-5">
                    Cost Center Lead + Corporate Counsel
                  </div>
                </div>

                <div className="p-3 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex flex-col gap-1">
                  <div className="text-gray-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    COMPLETION RULE
                  </div>
                  <div className="text-white text-sm font-normal font-['Geist'] leading-5">
                    Both parties must record positive approval
                  </div>
                </div>

                <div className="px-3 pt-3 pb-4 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex flex-col gap-1">
                  <div className="text-gray-400 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    CURRENT STATUS
                  </div>
                  <div className="text-white text-sm font-normal font-['Geist'] leading-5">
                    1 Approved, 1 Pending
                  </div>
                </div>
              </div>
            </div>

            {/* Explanatory Info Card */}
            <div className="px-5 py-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-2">
              <div className="text-gray-900 text-sm font-bold font-['Geist'] leading-6">
                Every Approval Plan Records:
              </div>
              <div className="text-gray-600 text-sm font-normal font-['Geist'] leading-5">
                Request ID, Subject &amp; Version Hash, Rule Inputs, Plan Version, Step Sequence, Approver Roles,
                Evidence Pointers, and Downstream Triggers.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

