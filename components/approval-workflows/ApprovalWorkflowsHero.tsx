"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Check, Clock, Key, FileText, Sparkles, Shield, File, Diamond, FileCheck } from "lucide-react";

export default function ApprovalWorkflowsHero() {
  return (
    <section className="w-full bg-[#F4F3EF] pt-10 pb-20 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow Badge */}
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-4 h-px bg-teal-800" />
          <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
            APPROVAL WORKFLOWS · MULTI-LEVEL APPROVALS
          </span>
        </div>

        {/* Hero Grid: Typography on Left, Interactive Simulation on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column (6 cols on lg) */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <h1 className="text-gray-900 text-5xl sm:text-6xl font-semibold font-['Geist'] leading-[1.08] sm:leading-[62.67px] tracking-tight">
              Get every governed <br />
              decision to the <br />
              <span className="font-['Instrument_Serif'] font-normal italic text-gray-900">
                right authority.
              </span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg font-normal font-['Geist'] leading-7 mt-6 max-w-xl">
              Route professional-services decisions through explicit approval paths
              connected to policy, contracts, milestones, changes, and payment
              protection. Approvers get context; engagements keep clear proof of who
              decided what, when, and under which authority.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href="#decision-packet"
                className="min-h-11 px-5 pt-2.5 pb-3 bg-teal-600 hover:bg-teal-700 text-white rounded-[10px] font-semibold font-['Geist'] text-base transition-colors inline-flex items-center gap-2.5 shadow-xs"
              >
                <span>Simulate Decision Packet</span>
                <ArrowRight className="size-4" />
              </a>

              <a
                href="#approval-plan"
                className="min-h-11 px-5 py-2.5 bg-white hover:bg-stone-50 text-teal-600 rounded-[10px] outline outline-1 outline-stone-300 font-semibold font-['Geist'] text-base transition-colors inline-flex items-center justify-center shadow-xs"
              >
                View Approval Plan
              </a>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center gap-3 mt-8 max-w-lg">
              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal font-['Geist'] text-gray-800 shadow-xs">
                <Key className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Explicit authority</span>
              </div>

              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal font-['Geist'] text-gray-800 shadow-xs">
                <File className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Context attached</span>
              </div>

              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal font-['Geist'] text-gray-800 shadow-xs">
                <Clock className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Version-aware</span>
              </div>

              <div className="h-9 px-3.5 bg-white rounded-full outline outline-1 outline-stone-300 inline-flex items-center gap-2 text-xs font-normal font-['Geist'] text-gray-800 shadow-xs">
                <Diamond className="size-3.5 text-teal-800" strokeWidth={2} />
                <span>Decision evidence</span>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols on lg) - Multi-Stage Interactive Card */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <div className="bg-neutral-900 rounded-3xl p-6 sm:p-8 shadow-[0px_40px_80px_-30px_rgba(15,21,27,0.60)] text-white relative overflow-hidden">
              {/* Radial subtle background */}
              <div className="absolute top-0 left-0 w-full h-full bg-radial from-white/10 from-5% to-transparent to-70% pointer-events-none" />

              {/* 3 Avatar Stages Header */}
              <div className="grid grid-cols-3 gap-3 pb-6 border-b border-slate-800/80 relative z-10">
                {/* Stage 1: Procurement Lead */}
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="relative size-20 sm:size-24 mb-1">
                    <div className="size-full rounded-full overflow-hidden shadow-[0px_0px_0px_2px_rgba(10,102,96,1.00)] outline outline-[3px] outline-neutral-900 bg-neutral-800 relative">
                      <Image
                        src="/images/approval-workflows/Procurement Leader portrait.png"
                        alt="Procurement Lead"
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                    <div className="size-6 absolute bottom-0 right-0 bg-emerald-300 rounded-full outline outline-2 outline-neutral-900 flex items-center justify-center text-neutral-900 shadow-xs">
                      <Check className="size-3 stroke-[3]" />
                    </div>
                  </div>
                  <div className="text-white text-xs sm:text-sm font-semibold font-['Geist'] leading-5">
                    Procurement Lead
                  </div>
                  <div className="text-gray-400 text-[10px] sm:text-xs font-normal font-['Geist_Mono'] leading-4">
                    Approved · 10:42 AM
                  </div>
                </div>

                {/* Stage 2: Budget Owner + Legal */}
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="relative size-20 sm:size-24 mb-1 flex items-center justify-center">
                    <div className="relative size-16 sm:size-18">
                      <div className="absolute top-0 left-0 size-11 sm:size-12 rounded-full overflow-hidden shadow-[0px_0px_0px_2px_rgba(111,194,185,1.00)] outline outline-[3px] outline-neutral-900 bg-neutral-800 z-10">
                        <Image
                          src="/images/approval-workflows/image (12).png"
                          alt="Budget Owner"
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 size-11 sm:size-12 rounded-full overflow-hidden shadow-[0px_0px_0px_2px_rgba(230,201,143,1.00)] outline outline-[3px] outline-neutral-900 bg-neutral-800 z-20">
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
                  <div className="text-white text-xs sm:text-sm font-semibold font-['Geist'] leading-5">
                    Budget Owner + Legal
                  </div>
                  <div className="text-gray-400 text-[10px] sm:text-xs font-normal font-['Geist_Mono'] leading-4">
                    Stage 2 · 1 of 2 Complete
                  </div>
                </div>

                {/* Stage 3: Execution Readiness */}
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="relative size-20 sm:size-24 mb-1 flex items-center justify-center">
                    <div className="size-16 sm:size-18 rounded-full bg-gray-800 shadow-[0px_0px_0px_2px_rgba(230,201,143,1.00)] outline outline-[3px] outline-neutral-900 flex items-center justify-center">
                      <FileCheck className="size-6 text-emerald-200" strokeWidth={1.75} />
                    </div>
                    <div className="size-6 absolute bottom-0 right-1 bg-gray-700 rounded-full outline outline-2 outline-neutral-900 flex items-center justify-center text-white shadow-xs">
                      <Clock className="size-3" strokeWidth={2} />
                    </div>
                  </div>
                  <div className="text-white text-xs sm:text-sm font-semibold font-['Geist'] leading-5">
                    Execution Readiness
                  </div>
                  <div className="text-gray-400 text-[10px] sm:text-xs font-normal font-['Geist_Mono'] leading-4">
                    System state · upcoming
                  </div>
                </div>
              </div>

              {/* White Inner Card: Live Decision Context */}
              <div className="bg-white rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.30)] p-5 sm:p-6 text-gray-900 mt-6 relative z-10 flex flex-col gap-3.5">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-stone-200">
                  <div>
                    <div className="text-gray-600 text-xs font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                      DECISION REQUEST · CONTRACT APPROVAL
                    </div>
                    <div className="text-gray-900 text-base font-semibold font-['Geist'] leading-6 mt-1">
                      External Finance Advisory Engagement
                    </div>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 bg-orange-100 rounded-[5px] outline outline-1 outline-orange-200 text-yellow-800 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                    LIVE CONTEXT
                  </span>
                </div>

                {/* Governed Object & Policy Trigger */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-stone-100 rounded-[10px] outline outline-1 outline-stone-300 flex flex-col gap-0.5">
                    <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                      GOVERNED OBJECT
                    </div>
                    <div className="text-gray-900 text-xs font-normal font-['Geist'] leading-5">
                      Contract v4 + SOW v2
                    </div>
                  </div>

                  <div className="p-3 bg-stone-100 rounded-[10px] outline outline-1 outline-stone-300 flex flex-col gap-0.5">
                    <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                      POLICY TRIGGER
                    </div>
                    <div className="text-gray-900 text-xs font-normal font-['Geist'] leading-5">
                      Profile “Regulated Advisory” · commercial threshold crossed
                    </div>
                  </div>
                </div>

                {/* Dual Reviewer State */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-stone-100 rounded-[10px] outline outline-1 outline-stone-300 flex flex-col justify-between gap-1.5">
                    <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                      BUDGET OWNER (ROBERT CHEN)
                    </div>
                    <div className="px-2 py-1 bg-slate-200 rounded-md outline outline-1 outline-slate-300 text-teal-800 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide w-fit">
                      APPROVED · 11:06 AM
                    </div>
                  </div>

                  <div className="p-3 bg-stone-100 rounded-[10px] outline outline-1 outline-stone-300 flex flex-col justify-between gap-1.5">
                    <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                      LEGAL REVIEWER (ELENA VANCE)
                    </div>
                    <div className="px-2 py-1 bg-orange-100 rounded-md outline outline-1 outline-orange-200 text-yellow-800 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide w-fit">
                      PENDING REVIEW · DUE OCT 2
                    </div>
                  </div>
                </div>

                {/* Diff Note */}
                <div className="text-gray-600 text-xs font-normal font-['Geist'] leading-5 pt-1">
                  <span>Material changes detected: </span>
                  <span className="font-semibold text-gray-800">Fee Cap</span>
                  <span> ($120k → $145k), </span>
                  <span className="font-semibold text-gray-800">Clause 9</span>
                  <span> (Liability revision), </span>
                  <span className="font-semibold text-gray-800">Milestone 3</span>
                  <span> date shift.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

