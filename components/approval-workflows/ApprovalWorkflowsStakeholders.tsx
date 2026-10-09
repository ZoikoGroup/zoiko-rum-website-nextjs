"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function ApprovalWorkflowsStakeholders() {
  return (
    <section className="w-full bg-[#F4F3EF] py-20 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              MULTI-STAKEHOLDER EXPERIENCE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                Fast for every side — <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  safe for each one.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6 pb-[0.63px]">
                Transparency for requesters, clarity for approvers, and protected
                progress for external service providers.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative w-full h-[460px] lg:h-[520px] bg-stone-300 rounded-3xl overflow-hidden">
            <Image
              src="/images/approval-workflows/image (20).png"
              alt="Director of Operations & Enterprise Governance"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute left-3 bottom-3 px-2 pt-1 pb-[5px] bg-white/90 rounded-md shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] backdrop-blur-xs flex items-center">
              <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-4">
                Director of Operations &amp; Enterprise Governance
              </span>
            </div>
          </div>
          {/* Left Column (7 cols): Built for Corporate Approvers Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-stone-300 p-7 flex flex-col justify-start items-start gap-2">
            <div className="pb-2 flex flex-col justify-start items-start">
              <div className="text-gray-900 text-2xl font-semibold font-['Geist'] leading-9">
                Built for Corporate Approvers
              </div>
            </div>

            <div className="w-full flex flex-col">
              <div className="py-3.5 border-b border-stone-300 flex items-start gap-3">
                <div className="size-4 shrink-0 mt-1 flex items-center justify-center">
                  <Check className="size-3.5 text-teal-800 stroke-[2.5]" />
                </div>
                <div className="text-gray-900 text-base font-normal font-['Geist'] leading-6">
                  Zero email ping-pong: complete diffs, rates, and budgets embedded in-stream.
                </div>
              </div>

              <div className="py-3.5 border-b border-stone-300 flex items-start gap-3">
                <div className="size-4 shrink-0 mt-1 flex items-center justify-center">
                  <Check className="size-3.5 text-teal-800 stroke-[2.5]" />
                </div>
                <div className="text-gray-900 text-base font-normal font-['Geist'] leading-6">
                  Outdated version lock: guaranteed protection against signing superseded drafts.
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <div className="size-4 shrink-0 mt-1 flex items-center justify-center">
                  <Check className="size-3.5 text-teal-800 stroke-[2.5]" />
                </div>
                <div className="text-gray-900 text-base font-normal font-['Geist'] leading-6">
                  One-click mobile decision packets with auditable biometric authentication.
                </div>
              </div>
            </div>

            {/* Badges Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-2">
              <span className="px-2 pt-[3px] pb-1 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-slate-300 text-teal-800 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                SLA Tracked
              </span>
              <span className="px-2 pt-[3px] pb-1 bg-orange-100 rounded-md outline outline-1 outline-offset-[-1px] outline-orange-200 text-yellow-800 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                Delegation Ready
              </span>
              <span className="px-2 pt-[3px] pb-1 bg-white rounded-md outline outline-1 outline-offset-[-1px] outline-stone-300 text-gray-600 text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight">
                Audited
              </span>
            </div>
          </div>

          {/* Right Column (5 cols): Photo Card */}
          
        </div>
      </div>
    </section>
  );
}

