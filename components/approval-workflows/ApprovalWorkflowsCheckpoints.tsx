"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FileText, CheckCircle2, RefreshCw, Flag, CreditCard, AlertCircle, Activity, TriangleAlert, Lock } from "lucide-react";

interface CheckpointItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  badgeText: string;
  quote: string;
  effectLabel: string;
  effectDesc: string;
  image: string;
  imageCaption: string;
}

const checkpoints: CheckpointItem[] = [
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
    icon: Activity,
    badgeText: "CONTRACT EXECUTION & SIGNATURE READINESS",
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
    imageCaption: "Commercial Lead & Legal Counsel · Amendment Review",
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
    imageCaption: "Engineering Lead & Product Owner · Milestone Acceptance",
  },
  {
    id: "payment",
    title: "Payment Release",
    subtitle: "Business authority prerequisite",
    icon: Lock,
    badgeText: "FUNDS MOVEMENT PREREQUISITE",
    quote: "“Is corporate disbursement authorized by the designated budget owner?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Captures the business consensus to release funds. Payment Protection executes the banking settlement and escrow disbursements.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Finance Director & Budget Owner · Release Authorization",
  },
  {
    id: "exception",
    title: "Policy Exception",
    subtitle: "Controlled rule deviation",
    icon: TriangleAlert,
    badgeText: "GOVERNED RULE WAIVER",
    quote: "“Who authorized an override to standard commercial liability thresholds?”",
    effectLabel: "DOWNSTREAM EFFECT",
    effectDesc:
      "Requires explicit justification and elevated executive authorization, ensuring no unlogged policy circumventions occur across any engagement.",
    image: "/images/approval-workflows/image (11).png",
    imageCaption: "Chief Risk Officer · Exception Approval",
  },
];

export default function ApprovalWorkflowsCheckpoints() {
  const [activeTab, setActiveTab] = useState(0);
  const activeCheckpoint = checkpoints[activeTab];

  return (
    <section className="w-full bg-[#F4F3EF] py-20 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="text-gray-900 text-base font-normal font-['Geist'] leading-7">
              Where Approval Workflows apply
            </div>

            <div className="flex flex-row gap-98">
              <div className="flex flex-col gap-1">
              <div className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px]">
                Governed decisions,
              </div>
             
              <div className="text-gray-900 text-4xl sm:text-5xl font-normal font-['Instrument_Serif'] italic leading-[51.56px]">
                exactly where configured.
              </div></div>
               <div className="text-gray-600 text-base font-normal font-['Geist'] leading-6 max-w-xl pb-[0.63px]">
            Representative governance checkpoints across the<br/> enterprise services lifecycle. Not every engagement<br/>
            requires every approval.
          </div>
            </div>

            
          </div>

         
        </div>

        {/* 6 Checkpoint Cards Row / Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {checkpoints.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeTab === idx;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`p-4 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-start min-h-40 outline outline-1 outline-offset-[-1px] ${
                  isActive
                    ? "bg-slate-200 outline-teal-800"
                    : "bg-white outline-stone-300 hover:outline-stone-400"
                }`}
              >
                <div
                  className={`size-11 rounded-xl flex items-center justify-center shrink-0 transition-colors outline outline-1 outline-offset-[-1px] ${
                    isActive
                      ? "bg-teal-800 text-white outline-teal-800"
                      : "bg-white text-teal-800 outline-stone-300"
                  }`}
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </div>

                <div className="mt-4 flex flex-col gap-1">
                  <div className="text-gray-900 text-sm font-semibold font-['Geist'] leading-6">
                    {item.title}
                  </div>
                  <div className="text-gray-600 text-xs font-normal font-['Geist'] leading-5">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Large Featured Callout Card */}
        <div className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-stone-300 overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-9 lg:p-10">
            {/* Left Column: Photo */}
            <div className="lg:col-span-5 relative w-full h-[300px] sm:h-[340px] rounded-2xl overflow-hidden bg-stone-300">
              <Image
                src={activeCheckpoint.image}
                alt={activeCheckpoint.imageCaption}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 533px"
              />
              <div className="absolute left-3 bottom-3 px-2 pt-1 pb-[5px] bg-white/90 rounded-md shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] backdrop-blur-xs flex items-center">
                <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-4">
                  {activeCheckpoint.imageCaption}
                </span>
              </div>
            </div>

            {/* Right Column: Content */}
            <div className="lg:col-span-7 flex flex-col justify-center gap-4">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2.5">
                <div className="w-4 h-px bg-teal-800" />
                <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                  {activeCheckpoint.badgeText}
                </span>
              </div>

              {/* Quote */}
              <div className="text-gray-900 text-2xl sm:text-3xl font-normal font-['Instrument_Serif'] italic leading-9 sm:leading-10">
                {activeCheckpoint.quote}
              </div>

              {/* Downstream Effect */}
              <div className="flex flex-col gap-1 pt-2">
                <div className="text-zinc-500 text-xs font-semibold font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  {activeCheckpoint.effectLabel}
                </div>
                <div className="text-gray-600 text-base font-normal font-['Geist'] leading-6">
                  {activeCheckpoint.effectDesc}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

