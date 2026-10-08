"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Check, Shield, FileCheck, Layers, Clock, Key, File, Clock1, Diamond } from "lucide-react";

export default function ApprovalWorkflowsHero() {
  return (
    <section className="w-full bg-[#F4F3EF] pt-12 pb-20 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow Badge */}
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-4 h-px bg-teal-800" />
          <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
            APPROVAL WORKFLOWS · MULTI-LEVEL APPROVALS
          </span>
        </div>

        {/* Hero Grid: Typography on Left, Interactive Simulation on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column (6 cols on lg) */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <h1 className="text-gray-900 text-5xl sm:text-6xl font-semibold  leading-[1.08] tracking-tight">
              Get every governed <br />
              decision to the <br />
              <span className="font-['Instrument_Serif'] font-normal italic text-gray-900">
                right authority.
              </span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg font-normal   leading-relaxed mt-6 max-w-xl">
              Route professional-services decisions through explicit approval paths connected to policy, contracts,
              milestones, changes, and payment protection. Approvers get context; engagements keep clear proof of who
              decided what, when, and under which authority.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mt-8">
              <a
                href="#decision-packet"
                className="min-h-11 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-[10px] font-semibold   text-base transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                <span>Simulate Decision Packet</span>
                <ArrowRight className="size-4" />
              </a>

              <a
                href="#approval-plan"
                className="min-h-11 px-5 py-2.5 bg-white hover:bg-stone-50 text-teal-700 rounded-[10px] outline outline-1 outline-stone-300 font-semibold   text-base transition-colors inline-flex items-center justify-center shadow-xs"
              >
                View Approval Plan
              </a>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal text-gray-800 shadow-xs">
                <Key className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Explicit authority</span>
              </div>

              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal text-gray-800 shadow-xs">
                <File className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Context attached</span>
              </div>

              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal text-gray-800 shadow-xs">
                <Clock className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Version-aware</span>
              </div>

              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal text-gray-800 shadow-xs">
                <Diamond className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Decision evidence</span>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols on lg) - Multi-Stage Interactive Card */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <div className="bg-[#141A21] rounded-[24px] p-6 sm:p-7 shadow-2xl border border-slate-800 text-white">
              {/* 3 Circular Avatar Stages Header */}
              <div className="grid grid-cols-3 gap-3 pb-6 border-b border-slate-800">
                {/* Stage 1 */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative size-16 sm:size-20 mb-2.5">
                    <div className="size-full rounded-full overflow-hidden border-2 border-emerald-400 bg-slate-800 relative">
                      <Image
                        src="/images/approval-workflows/Procurement Leader portrait.png"
                        alt="Procurement Leader"
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 size-5 sm:size-6 rounded-full bg-emerald-500 border-2 border-[#141A21] flex items-center justify-center text-white">
                      <Check className="size-3 stroke-[3]" />
                    </div>
                  </div>
                  <div className="text-white text-xs sm:text-sm font-semibold   leading-tight">
                    Procurement Leader
                  </div>
                  <div className="text-emerald-400 text-[10px] sm:text-xs mt-0.5">
                    Stage 1 · Complete
                  </div>
                </div>

                {/* Stage 2 (Active Quorum) */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative size-16 sm:size-20 mb-2.5 flex items-center justify-center">
                    {/* Overlapping Circles */}
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                      <div className="absolute top-0 left-0 size-10 sm:size-11 rounded-full overflow-hidden border-2 border-teal-400 bg-slate-800 z-10">
                        <Image
                          src="/images/approval-workflows/image (12).png"
                          alt="Budget Owner"
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 size-10 sm:size-11 rounded-full overflow-hidden border-2 border-amber-400 bg-slate-800 z-20">
                        <Image
                          src="/images/approval-workflows/image (16).png"
                          alt="Corporate Counsel"
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-white text-xs sm:text-sm font-semibold   leading-tight">
                    Budget Owner + Legal
                  </div>
                  <div className="text-amber-400 text-[10px] sm:text-xs mt-0.5">
                    Stage 2 · 1 of 2 Complete
                  </div>
                </div>

                {/* Stage 3 (Upcoming Execution) */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative size-16 sm:size-20 mb-2.5 flex items-center justify-center">
                    <div className="size-14 sm:size-16 rounded-full border-2 border-dashed border-slate-600 bg-slate-800/80 flex items-center justify-center">
                      <Shield className="size-6 text-slate-400" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 size-5 sm:size-6 rounded-full bg-slate-700 border-2 border-[#141A21] flex items-center justify-center text-slate-300">
                      <Clock className="size-3" />
                    </div>
                  </div>
                  <div className="text-white text-xs sm:text-sm font-semibold   leading-tight">
                    Execution Readiness
                  </div>
                  <div className="text-gray-400 text-[10px] sm:text-xs mt-0.5">
                    System state · upcoming
                  </div>
                </div>
              </div>

              {/* White Inner Card: Live Decision Context */}
              <div className="bg-white rounded-[18px] p-5 sm:p-6 text-gray-900 shadow-lg mt-6 border border-stone-200">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200">
                  <div>
                    <div className="text-gray-500 text-[11px] font-normal uppercase tracking-wider">
                      DECISION REQUEST · CONTRACT APPROVAL
                    </div>
                    <div className="text-gray-900 text-base sm:text-lg font-semibold   mt-0.5">
                      External Finance Advisory Engagement
                    </div>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 bg-orange-100 border border-orange-200 text-yellow-800 text-[10px] uppercase font-medium rounded">
                    LIVE CONTEXT
                  </span>
                </div>

                {/* Governed Object & Policy Trigger */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3.5">
                  <div className="p-3 bg-[#F8F7F4] rounded-[10px] border border-stone-200">
                    <div className="text-zinc-500 text-[10px] font-normal uppercase tracking-wide">
                      GOVERNED OBJECT
                    </div>
                    <div className="text-gray-900 text-xs sm:text-sm font-medium   mt-1">
                      Contract v4 + SOW v2
                    </div>
                  </div>

                  <div className="p-3 bg-[#F8F7F4] rounded-[10px] border border-stone-200">
                    <div className="text-zinc-500 text-[10px] font-normal uppercase tracking-wide">
                      POLICY TRIGGER
                    </div>
                    <div className="text-gray-900 text-xs sm:text-sm font-medium   mt-1">
                      Profile “Regulated Advisory” · commercial threshold crossed
                    </div>
                  </div>
                </div>

                {/* Dual Reviewer State */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2.5">
                  <div className="p-3 bg-[#F8F7F4] rounded-[10px] border border-stone-200 flex flex-col justify-between">
                    <div className="text-zinc-500 text-[10px] font-normal uppercase tracking-wide">
                      BUDGET OWNER (ROBERT CHEN)
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 bg-slate-200 border border-slate-300 rounded text-teal-800 text-[10px] uppercase tracking-wide w-fit font-medium">
                      <Check className="size-3 text-teal-800" strokeWidth={3} />
                      <span>APPROVED · 11:06 AM</span>
                    </div>
                  </div>

                  <div className="p-3 bg-[#F8F7F4] rounded-[10px] border border-stone-200 flex flex-col justify-between">
                    <div className="text-zinc-500 text-[10px] font-normal uppercase tracking-wide">
                      LEGAL REVIEWER (ELENA VANCE)
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 bg-orange-100 border border-orange-200 rounded text-yellow-800 text-[10px] uppercase tracking-wide w-fit font-medium">
                      <Clock className="size-3 text-yellow-800" />
                      <span>PENDING REVIEW · DUE OCT 2</span>
                    </div>
                  </div>
                </div>

                {/* Diff Note */}
                <div className="mt-3.5 p-3 bg-stone-50 rounded-[10px] border border-stone-200 text-xs text-gray-600  ">
                  <span className="font-semibold text-gray-800">Material changes detected: </span>
                  Fee Cap ($120k → $145k), Clause 9 (Liability revision), Milestone 3 date shift.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
