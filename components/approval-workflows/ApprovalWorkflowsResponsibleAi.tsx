"use client";

import React from "react";
import Image from "next/image";
import { Check, X } from "lucide-react";

const assists = [
  "Synthesizing differences between draft revisions and approved master terms.",
  "Flagging clauses that exceed configured enterprise policy thresholds.",
  "Verifying required supporting evidence artifacts before notifying approvers.",
  "Drafting preliminary decision rationale notes for human editing.",
];

const neverDoes = [
  "Submit an approval or rejection on behalf of an enterprise role.",
  "Waive separation-of-duties or spending threshold checks.",
  "Fabricate policy reasons or approve outside verified governance.",
  "Authorize direct money movement or banking disbursements.",
];

export default function ApprovalWorkflowsResponsibleAi() {
  return (
    <section className="w-full bg-white py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              RESPONSIBLE AI
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[1.1] tracking-tight">
                AI summarizes. <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  Accountable people decide.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-relaxed">
                AI accelerates understanding without acquiring decision authority. Every action remains anchored to
                authenticated human signatories.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Comparative Cards & Disclosure Banner */}
          <div className="lg:col-span-7 bg-white rounded-3xl outline outline-1 outline-stone-300 overflow-hidden shadow-sm flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200">
              {/* What AI Assists With */}
              <div className="p-6 sm:p-7 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-teal-800 font-semibold font-['Geist'] text-base sm:text-lg">
                  <div className="size-6 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center">
                    <Check className="size-3.5 text-teal-800 stroke-[3]" />
                  </div>
                  <span>What AI Assists With</span>
                </div>

                <div className="divide-y divide-stone-200 text-xs sm:text-sm font-normal text-gray-700 font-['Geist']">
                  {assists.map((item, idx) => (
                    <div key={idx} className="py-3 flex items-start gap-2.5">
                      <div className="size-1.5 rounded-full bg-teal-800 mt-2 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What AI Never Does */}
              <div className="p-6 sm:p-7 bg-[#FAF9F6] flex flex-col gap-4">
                <div className="flex items-center gap-2 text-orange-900 font-semibold font-['Geist'] text-base sm:text-lg">
                  <div className="size-6 rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center">
                    <X className="size-3.5 text-orange-800 stroke-[3]" />
                  </div>
                  <span>What AI Never Does</span>
                </div>

                <div className="divide-y divide-stone-200 text-xs sm:text-sm font-normal text-gray-700 font-['Geist']">
                  {neverDoes.map((item, idx) => (
                    <div key={idx} className="py-3 flex items-start gap-2.5">
                      <div className="size-1.5 rounded-full bg-orange-700 mt-2 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Platform Mandatory Disclosure Banner */}
            <div className="p-5 bg-slate-200/80 border-t border-stone-300 text-xs sm:text-sm text-gray-800 font-['Geist'] leading-relaxed">
              <span className="font-bold text-gray-900">Platform Mandatory Disclosure: </span>
              Every AI-generated summary carries explicit provenance links. Final decision attribution is bound
              exclusively to authenticated human actors.
            </div>
          </div>

          {/* Right Column (5 cols): Photo Card */}
          <div className="lg:col-span-5 relative w-full h-[420px] sm:h-[480px] lg:h-[520px] bg-stone-300 rounded-3xl overflow-hidden shadow-sm">
            <Image
              src="/images/approval-workflows/image (21).png"
              alt="Executive Counsel Reviewing Synthesized Term Summary"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute left-4 bottom-4 px-3 py-1.5 bg-white/90 backdrop-blur-xs rounded-md shadow-xs border border-stone-200 max-w-[90%]">
              <span className="text-gray-900 text-xs font-normal">
                Executive Counsel Reviewing Synthesized Term Summary
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
