"use client";

import React from "react";
import Image from "next/image";
import { AlertTriangle } from "lucide-react";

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
    style: "bg-white outline outline-1 outline-offset-[-1px] outline-stone-300 text-gray-600",
  },
  {
    step: "2. SLA Overdue",
    action: "Direct alert to approver + notification to project owner",
    style: "bg-orange-100 outline outline-1 outline-offset-[-1px] outline-orange-200 text-yellow-800",
  },
  {
    step: "3. Executive Escalation",
    action: "Route re-dispatched to pre-approved department peer",
    style: "bg-orange-100 outline outline-1 outline-offset-[-1px] outline-orange-200 text-yellow-800",
  },
  {
    step: "4. Blocked Resolution",
    action: "Admin intervention required; no silent auto-approval",
    style: "bg-rose-100 outline outline-1 outline-offset-[-1px] outline-red-200 text-orange-800",
  },
];

export default function ApprovalWorkflowsDelegation() {
  return (
    <section className="w-full bg-[#F4F3EF] py-20 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              DELEGATION &amp; ESCALATION
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                Availability handled — <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  without authority leakage.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6 pb-[0.63px]">
                Temporary handovers maintain velocity while strictly preserving
                organizational authority boundaries.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (6 cols): Scoped Delegation Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-stone-300 overflow-hidden flex flex-col justify-start items-start">
            <div className="relative w-full h-56 bg-stone-300 overflow-hidden">
              <Image
                src="/images/approval-workflows/image (18).png"
                alt="Formal Pre-Travel Authority Handover"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute left-3 bottom-3 px-2 pt-1 pb-[5px] bg-white/90 rounded-md shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] backdrop-blur-xs flex items-center">
                <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-4">
                  Formal Pre-Travel Authority Handover
                </span>
              </div>
            </div>

            <div className="w-full p-6 flex flex-col gap-2">
              <h3 className="text-gray-900 text-xl font-semibold font-['Geist'] leading-8">
                Scoped, Time-Bounded Delegation
              </h3>

              <div className="flex flex-col">
                {delegationRules.map((rule, idx) => (
                  <div
                    key={idx}
                    className={`py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-3 ${
                      idx !== delegationRules.length - 1 ? "border-b border-stone-300" : ""
                    }`}
                  >
                    <span className="w-36 text-gray-900 text-sm font-semibold font-['Geist'] leading-5 shrink-0">
                      {rule.title}
                    </span>
                    <p className="text-gray-900 text-sm font-normal font-['Geist'] leading-5 flex-1">
                      {rule.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Escalation Matrix */}
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5 pb-1">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                ESCALATION MATRIX
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {escalationTiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-3 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${tier.style}`}
                >
                  <span className="text-sm font-semibold font-['Geist_Mono'] leading-5 tracking-wide">
                    {tier.step}
                  </span>
                  <span className="text-sm font-normal font-['Geist_Mono'] leading-5 tracking-wide">
                    {tier.action}
                  </span>
                </div>
              ))}
            </div>

            {/* Dark Inflexible Principle Pill */}
            <div className="mt-2.5 p-4 bg-neutral-900 rounded-2xl flex items-center gap-2.5">
              <AlertTriangle className="size-5 text-amber-200 shrink-0" strokeWidth={1.75} />
              <div className="text-sm font-normal font-['Geist'] leading-5 text-white">
                <span className="font-bold">Inflexible Principle: </span>
                Inaction or timeout never constitutes approval.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

