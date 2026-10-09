"use client";

import React from "react";
import Image from "next/image";
import { Check, AlertCircle, X } from "lucide-react";

const assists = [
  "Highlighting redlines and non-standard clause deviations.",
  "Synthesizing multi-document milestone acceptance packets.",
  "Matching incoming invoices to verified contractual rate cards.",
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
    <section className="w-full bg-white py-24 border-t border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              RESPONSIBLE AI
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                AI summarizes. <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  Accountable people decide.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6 pb-[0.63px]">
                Artificial intelligence accelerates comprehension but possesses zero legal
                or commercial decision authority.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 relative w-full h-[460px] lg:h-[518px] bg-stone-300 rounded-3xl overflow-hidden">
            <Image
              src="/images/approval-workflows/image (21).png"
              alt="Executive Counsel Reviewing Synthesized Term Summary"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute left-3 bottom-3 px-2 pt-1 pb-[5px] bg-white/90 rounded-md shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] backdrop-blur-xs flex items-center">
              <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-4">
                Executive Counsel Reviewing Synthesized Term Summary
              </span>
            </div>
          </div>
          {/* Left Column (7 cols): Comparative Cards & Disclosure Banner */}
          <div className="lg:col-span-7 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-stone-300 overflow-hidden flex flex-col justify-start items-start">
            <div className="w-full grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-300">
              {/* What AI Assists With */}
              <div className="px-7 pt-7 pb-8 flex flex-col justify-start items-start gap-1.5">
                <div className="pb-2 flex items-center gap-2">
                  <div className="size-5 flex items-center justify-center">
                    <Check className="size-5 text-teal-800 stroke-[2.5]" />
                  </div>
                  <div className="text-gray-900 text-lg font-semibold font-['Geist'] leading-7">
                    What AI Assists With
                  </div>
                </div>

                <div className="w-full flex flex-col">
                  {assists.map((item, idx) => (
                    <div
                      key={idx}
                      className={`min-h-16 py-3 flex items-center text-gray-900 text-sm font-normal font-['Geist'] leading-5 ${
                        idx !== assists.length - 1 ? "border-b border-stone-300" : ""
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* What AI Never Does */}
              <div className="px-7 pt-7 pb-8 bg-stone-100 flex flex-col justify-start items-start gap-1.5">
                <div className="pb-2 flex items-center gap-2">
                  <div className="size-5  flex items-center justify-center">
                    <X className="size-5 text-orange-800" strokeWidth={2.5} />
                  </div>
                  <div className="text-gray-900 text-lg font-semibold font-['Geist'] leading-7">
                    What AI Never Does
                  </div>
                </div>

                <div className="w-full flex flex-col">
                  {neverDoes.map((item, idx) => (
                    <div
                      key={idx}
                      className={`min-h-16 py-3 flex items-center text-gray-900 text-sm font-normal font-['Geist'] leading-5 ${
                        idx !== neverDoes.length - 1 ? "border-b border-stone-300" : ""
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Platform Mandatory Disclosure Banner */}
            <div className="w-full px-7 py-4.5 bg-slate-200 border-t border-stone-300 flex flex-col justify-start items-start">
              <div className="text-gray-800 text-sm font-normal font-['Geist'] leading-5">
                <span className="font-bold">Platform Mandatory Disclosure: </span>
                Every AI-generated summary carries explicit provenance links. Final decision attribution
                is bound exclusively to authenticated human actors.
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Photo Card */}
          
        </div>
      </div>
    </section>
  );
}

