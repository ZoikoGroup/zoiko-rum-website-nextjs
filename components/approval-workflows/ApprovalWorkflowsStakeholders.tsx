"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function ApprovalWorkflowsStakeholders() {
  return (
    <section className="w-full bg-[#F4F3EF] py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              MULTI-STAKEHOLDER EXPERIENCE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[1.1] tracking-tight">
                Fast for every side — <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  safe for each one.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-relaxed">
                Transparency for requesters, clarity for approvers, and protected progress for external service
                providers.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column (7 cols): Built for Corporate Approvers Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl outline outline-1 outline-stone-300 p-8 sm:p-10 shadow-sm flex flex-col gap-6">
            <h3 className="text-gray-900 text-2xl sm:text-3xl font-semibold font-['Geist']">
              Built for Corporate Approvers
            </h3>

            <div className="divide-y divide-stone-200">
              <div className="py-4 flex items-start gap-3.5">
                <div className="size-5 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="size-3 text-teal-800 stroke-[3]" />
                </div>
                <p className="text-gray-900 text-base font-normal font-['Geist'] leading-relaxed">
                  <span className="font-semibold">Zero email ping-pong:</span> complete diffs, rates, and budgets
                  embedded in-stream with instant access to historical engagement context.
                </p>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <div className="size-5 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="size-3 text-teal-800 stroke-[3]" />
                </div>
                <p className="text-gray-900 text-base font-normal font-['Geist'] leading-relaxed">
                  <span className="font-semibold">Outdated version lock:</span> guaranteed protection against signing
                  superseded drafts or unverified redlines.
                </p>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <div className="size-5 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="size-3 text-teal-800 stroke-[3]" />
                </div>
                <p className="text-gray-900 text-base font-normal font-['Geist'] leading-relaxed">
                  <span className="font-semibold">One-click mobile decision packets</span> with auditable biometric
                  authentication and tamper-evident logging.
                </p>
              </div>
            </div>

            {/* Badges Strip */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="px-3 py-1 bg-slate-200 border border-slate-300 rounded-md text-xs text-teal-800 font-medium">
                SLA Tracked
              </span>
              <span className="px-3 py-1 bg-orange-100 border border-orange-200 rounded-md text-xs text-yellow-800 font-medium">
                Delegation Ready
              </span>
              <span className="px-3 py-1 bg-white border border-stone-300 rounded-md text-xs text-gray-600 font-medium">
                Audited
              </span>
            </div>
          </div>

          {/* Right Column (5 cols): Photo Card */}
          <div className="lg:col-span-5 relative w-full h-[450px] sm:h-[520px] lg:h-[580px] bg-stone-300 rounded-3xl overflow-hidden shadow-sm">
            <Image
              src="/images/approval-workflows/image (20).png"
              alt="Director of Operations & Enterprise Governance"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute left-4 bottom-4 px-3 py-1.5 bg-white/90 backdrop-blur-xs rounded-md shadow-xs border border-stone-200 max-w-[90%]">
              <span className="text-gray-900 text-xs font-normal">
                Director of Operations &amp; Enterprise Governance
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
