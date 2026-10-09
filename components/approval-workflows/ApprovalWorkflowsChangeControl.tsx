"use client";

import React from "react";
import Image from "next/image";

const lifecycleSteps = [
  {
    title: "Draft Ready for Review",
    description: "Decision request is pinned to the exact contract cryptographic hash.",
  },
  {
    title: "Approved Version",
    description: "Evidence recorded; Contracts unlocks signature preparation for all parties.",
  },
  {
    title: "Material Edit Trigger",
    description: "Post-approval edits immediately mark prior approval superseded and re-route.",
  },
  {
    title: "Change Order Routing",
    description: "Scope or budget amendments spawn an isolated governed decision ticket.",
  },
  {
    title: "Signature Execution",
    description: "Signature remains an agreement ceremony; approval records corporate authority.",
  },
];

export default function ApprovalWorkflowsChangeControl() {
  return (
    <section className="w-full bg-[#F4F3EF] py-20 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              CONTRACTS, SOWS &amp; CHANGE CONTROL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                Approve the exact version <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  — and know when it changes.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6 pb-[0.63px]">
                Approval Workflows acts as the decision gateway for Contracts. Re-edits
                automatically supersede prior decisions.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): 5 Lifecycle Rows */}
          <div className="lg:col-span-7 flex flex-col gap-2.5">
            {lifecycleSteps.map((step, idx) => (
              <div
                key={idx}
                className="px-4 py-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col sm:flex-row sm:items-center justify-start gap-4"
              >
                <div className="w-52 shrink-0">
                  <span className="text-gray-900 text-sm font-semibold font-['Geist'] leading-5">
                    {step.title}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm font-normal font-['Geist'] leading-5">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column (5 cols): Photo + Amber Invariance Banner */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {/* Image Card */}
            <div className="relative w-full h-80 bg-stone-300 rounded-2xl overflow-hidden">
              <Image
                src="/images/approval-workflows/image (17).png"
                alt="Contract Redline & Diff Comparison"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute left-3 bottom-3 px-2 pt-1 pb-[5px] bg-white/90 rounded-md shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] backdrop-blur-xs flex items-center">
                <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-4">
                  Contract Redline &amp; Diff Comparison
                </span>
              </div>
            </div>

            {/* Amber Audit Invariance Card */}
            <div className="px-4 pt-3.5 pb-4 bg-orange-100 rounded-2xl outline outline-1 outline-offset-[-1px] outline-orange-200 flex flex-col justify-start items-start">
              <div className="text-yellow-800 text-sm font-normal font-['Geist'] leading-5">
                <span className="font-bold">Audit Invariance: </span>
                An agreement cannot claim valid approval unless the signed payload matches
                the approved version digest character-for-character.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

