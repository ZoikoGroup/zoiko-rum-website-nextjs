"use client";

import React from "react";
import Image from "next/image";
import { ShieldAlert } from "lucide-react";

const delegationRules = [
  {
    title: "Eligibility",
    desc: "Delegate must independently possess required compliance credentials.",
  },
  {
    title: "Time Window",
    desc: "Explicit start and expiration date; revocable instantly at any time.",
  },
  {
    title: "Scope Limits",
    desc: "Restricted to specific cost centers, spend caps, or service types.",
  },
  {
    title: "Full Attribution",
    desc: "Audit log cites both delegator and acting delegate.",
  },
];

const escalationTiers = [
  {
    step: "1. Upcoming Due Date",
    action: "Gentle notification 48h prior to SLA",
    style: "bg-white border-stone-300 text-gray-700",
  },
  {
    step: "2. SLA Overdue",
    action: "Direct alert to approver + notification to project owner",
    style: "bg-orange-100/80 border-orange-200 text-yellow-900",
  },
  {
    step: "3. Executive Escalation",
    action: "Route re-dispatched to pre-approved department peer",
    style: "bg-orange-100 border-orange-300 text-yellow-900 font-medium",
  },
  {
    step: "4. Blocked Resolution",
    action: "Admin intervention required; no silent auto-approval",
    style: "bg-amber-100 border-amber-300 text-orange-950 font-medium",
  },
];

export default function ApprovalWorkflowsDelegation() {
  return (
    <section className="w-full bg-[#F4F3EF] py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              DELEGATION &amp; ESCALATION
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[1.1] tracking-tight">
                Availability handled — <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  without authority leakage.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-relaxed">
                Temporary handovers maintain velocity while strictly preserving organizational authority boundaries.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (6 cols): Scoped Delegation Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl outline outline-1 outline-stone-300 overflow-hidden shadow-sm flex flex-col">
            <div className="relative w-full h-56 bg-stone-300 overflow-hidden">
              <Image
                src="/images/approval-workflows/image (18).png"
                alt="Formal Pre-Travel Authority Handover"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute left-4 bottom-4 px-3 py-1.5 bg-white/90 backdrop-blur-xs rounded-md shadow-xs border border-stone-200">
                <span className="text-gray-900 text-xs font-normal">
                  Formal Pre-Travel Authority Handover
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex flex-col gap-4">
              <h3 className="text-gray-900 text-xl font-semibold font-['Geist']">
                Scoped, Time-Bounded Delegation
              </h3>

              <div className="divide-y divide-stone-200">
                {delegationRules.map((rule, idx) => (
                  <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <span className="w-36 text-gray-900 text-sm font-semibold font-['Geist'] shrink-0">
                      {rule.title}
                    </span>
                    <p className="text-gray-600 text-sm font-normal font-['Geist'] leading-relaxed flex-1">
                      {rule.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Escalation Matrix */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
                ESCALATION MATRIX
              </span>
            </div>

            <div className="space-y-2.5">
              {escalationTiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs ${tier.style}`}
                >
                  <span className="text-xs sm:text-sm font-semibold">
                    {tier.step}
                  </span>
                  <span className="text-xs sm:text-sm font-normal sm:text-right">
                    {tier.action}
                  </span>
                </div>
              ))}
            </div>

            {/* Dark Principle Pill */}
            <div className="mt-4 p-5 bg-[#141A21] rounded-2xl border border-slate-800 text-white flex items-start gap-3.5 shadow-md">
              <ShieldAlert className="size-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-sm font-normal font-['Geist'] leading-relaxed">
                <span className="font-semibold text-amber-300">Inflexible Principle: </span>
                No silent auto-approval. An unanswered request escalates to an authenticated supervisor; it never
                approves itself.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
