"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FileText, CheckCircle2, RefreshCw, Flag, CreditCard, AlertCircle } from "lucide-react";

const checkpoints = [
  {
    id: "sow",
    title: "Scope & SOW",
    subtitle: "Commercial commitment",
    icon: FileText,
    badgeText: "CONTRACT EXECUTION & VERSION REVIEW",
    quote: "“Is this exact agreement version approved for signature and execution readiness?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Unlocks execution readiness when all required approvals (commercial, legal, compliance) are satisfied. Contracts retains signature ownership and ensures executed copies map to the approved hash.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Legal Counsel & Procurement · Document Diff Review",
  },
  {
    id: "contract",
    title: "Contract Execution",
    subtitle: "Signature readiness",
    icon: CheckCircle2,
    badgeText: "EXECUTION BINDING",
    quote: "“Has every governing party consented to the exact final legal draft?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Guarantees that signatories only receive invariant document bundles whose legal provisions match the exact version signed off by counsel.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Legal Counsel & Procurement · Document Diff Review",
  },
  {
    id: "change",
    title: "Change Orders",
    subtitle: "Scope & price revisions",
    icon: RefreshCw,
    badgeText: "SCOPE & PRICE VARIATION",
    quote: "“Does this amendment increase total liability or introduce out-of-budget fee caps?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Spawns an isolated re-approval route without halting existing delivered milestones, ensuring operational continuity with rigorous financial controls.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Legal Counsel & Procurement · Document Diff Review",
  },
  {
    id: "milestone",
    title: "Milestone Sign-off",
    subtitle: "Deliverable acceptance",
    icon: Flag,
    badgeText: "DELIVERABLE ACCEPTANCE",
    quote: "“Has the technical sponsor verified the delivered proof-of-work criteria?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Routes deliverable artifacts to authenticated technical sponsors before releasing escrow holds or authorizing payment processing.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Legal Counsel & Procurement · Document Diff Review",
  },
  {
    id: "payment",
    title: "Payment Release",
    subtitle: "Business authority prerequisite",
    icon: CreditCard,
    badgeText: "FUNDS MOVEMENT PREREQUISITE",
    quote: "“Is corporate disbursement authorized by the designated budget owner?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Captures the business consensus to release funds. Payment Protection executes the banking settlement and escrow disbursements.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Legal Counsel & Procurement · Document Diff Review",
  },
  {
    id: "exception",
    title: "Policy Exception",
    subtitle: "Controlled rule deviation",
    icon: AlertCircle,
    badgeText: "GOVERNED RULE WAIVER",
    quote: "“Who authorized an override to standard commercial liability thresholds?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Requires explicit justification and elevated executive authorization, ensuring no unlogged policy circumventions occur across any engagement.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Legal Counsel & Procurement · Document Diff Review",
  },
];

export default function ApprovalWorkflowsCheckpoints() {
  const [activeTab, setActiveTab] = useState(0);
  const activeCheckpoint = checkpoints[activeTab];

  return (
    <section className="w-full bg-[#F4F3EF] py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="text-gray-900 text-base font-normal   mb-3">
            Where Approval Workflows apply
          </div>

          <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold   leading-[1.1] tracking-tight">
            Governed decisions, <br />
            <span className="font-['Instrument_Serif'] font-normal italic">
              exactly where configured.
            </span>
          </h2>

          <p className="text-gray-600 text-base font-normal   leading-relaxed mt-4 max-w-2xl">
            Representative governance checkpoints across the enterprise services lifecycle. Not every engagement
            requires every approval.
          </p>
        </div>

        {/* 6 Checkpoint Cards Row / Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {checkpoints.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeTab === idx;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`p-4 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-between min-h-[160px] ${
                  isActive
                    ? "bg-slate-200 outline outline-1 outline-teal-800 shadow-sm"
                    : "bg-white outline outline-1 outline-stone-300 hover:outline-stone-400 hover:shadow-xs"
                }`}
              >
                <div
                  className={`size-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-teal-800 text-white"
                      : "bg-white border border-stone-300 text-teal-800"
                  }`}
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </div>

                <div className="mt-4">
                  <div className="text-gray-900 text-sm font-semibold   leading-snug">
                    {item.title}
                  </div>
                  <div className="text-gray-600 text-xs font-normal   mt-1 leading-4">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Large Featured Callout Card */}
        <div className="bg-white rounded-3xl outline outline-1 outline-stone-300 overflow-hidden shadow-sm">
          <div className="p-8 sm:p-12 border-b border-stone-200">
            {/* Top Badge */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
                {activeCheckpoint.badgeText}
              </span>
            </div>

            {/* Headline Quote */}
            <h3 className="text-gray-900 text-2xl sm:text-3xl lg:text-4xl font-normal font-['Instrument_Serif'] leading-tight max-w-4xl">
              {activeCheckpoint.quote}
            </h3>

            {/* Downstream Effect */}
            <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col gap-1.5 max-w-3xl">
              <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wide">
                {activeCheckpoint.effectLabel}
              </div>
              <p className="text-gray-600 text-base font-normal   leading-relaxed">
                {activeCheckpoint.effectDesc}
              </p>
            </div>
          </div>

          {/* Photo Banner with Caption */}
          <div className="relative w-full h-72 sm:h-80 md:h-96 bg-stone-200 overflow-hidden">
            <Image
              src={activeCheckpoint.image}
              alt={activeCheckpoint.imageCaption}
              fill
              className="object-cover"
              sizes="(max-width: 1344px) 100vw, 1344px"
            />
            <div className="absolute left-4 bottom-4 px-3 py-1.5 bg-white/90 backdrop-blur-xs rounded-md shadow-sm border border-stone-200">
              <span className="text-gray-900 text-xs font-normal">
                {activeCheckpoint.imageCaption}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
