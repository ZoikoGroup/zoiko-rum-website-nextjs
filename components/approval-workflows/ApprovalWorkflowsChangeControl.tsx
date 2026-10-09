"use client";

import React from "react";
import Image from "next/image";
import { AlertCircle } from "lucide-react";

const lifecycleSteps = [
  {
    title: "Drafting & Configuration",
    description: "Authoring SOW terms against buyer governance policy templates.",
  },
  {
    title: "Routing Snapshot",
    description: "Cryptographic SHA-256 hash snapshot captured before dispatching.",
  },
  {
    title: "Re-Approval Invalidation",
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
    <section className="w-full bg-[#F4F3EF] py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              CONTRACTS, SOWS &amp; CHANGE CONTROL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold   leading-[1.1] tracking-tight">
                Approve the exact version — <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  and know when it changes.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal   leading-relaxed">
                Approval is bound to a specific document version snapshot. Any subsequent edit immediately breaks
                approval validity and demands explicit re-routing.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): 5 Lifecycle Rows */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {lifecycleSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-5 bg-white rounded-2xl outline outline-1 outline-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs hover:shadow-xs transition-shadow"
              >
                <div className="w-56 shrink-0">
                  <span className="text-gray-900 text-sm font-semibold  ">
                    {step.title}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-xs sm:text-sm font-normal   leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column (5 cols): Photo + Amber Invariance Banner */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Image Card */}
            <div className="relative w-full h-80 bg-stone-300 rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="/images/approval-workflows/image (17).png"
                alt="Contract Redline & Diff Comparison"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute left-4 bottom-4 px-3 py-1.5 bg-white/90 backdrop-blur-xs rounded-md shadow-xs border border-stone-200">
                <span className="text-gray-900 text-xs font-normal">
                  Contract Redline &amp; Diff Comparison
                </span>
              </div>
            </div>

            {/* Amber Audit Invariance Card */}
            <div className="p-5 bg-orange-100 rounded-2xl outline outline-1 outline-orange-200 flex items-start gap-3.5 shadow-2xs">
              <AlertCircle className="size-5 text-yellow-800 shrink-0 mt-0.5" />
              <div>
                <span className="text-yellow-800 text-sm font-bold  ">
                  Audit Invariance:
                </span>{" "}
                <span className="text-yellow-800 text-sm font-normal   leading-relaxed">
                  An agreement cannot claim valid approval unless the signed payload matches the approved version
                  digest character-for-character.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
