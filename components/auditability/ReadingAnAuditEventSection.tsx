"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AuditEventItem {
  id: string;
  title: string;
  domain: string;
  timeLabel: string;
  statusText: string;
  statusBadgeClass: string;
  detail: {
    title: string;
    sourceDomain: string;
    objectVersion: string;
    actor: string;
    authority: string;
    time: string;
    result: string;
  };
}

const AUDIT_EVENTS: AuditEventItem[] = [
  {
    id: "sow-approved",
    title: "SOW version approved",
    domain: "Contracts / SOW",
    timeLabel: "[time]",
    statusText: "Current",
    statusBadgeClass: "bg-[#E6F4F1] text-[#0E5A44] border border-[#34D1BF]/40",
    detail: {
      title: "SOW version approved",
      sourceDomain: "CONTRACTS / SOW",
      objectVersion: "[SOW] V3",
      actor: "[APPROVER · ROLE]",
      authority: "[DELEGATION / POLICY REF]",
      time: "[Authoritative time] · [timezone]",
      result: "SOW V3 EFFECTIVE",
    },
  },
  {
    id: "milestone-accepted",
    title: "Milestone 2 accepted",
    domain: "Milestones",
    timeLabel: "[time]",
    statusText: "Current",
    statusBadgeClass: "bg-[#E6F4F1] text-[#0E5A44] border border-[#34D1BF]/40",
    detail: {
      title: "Milestone 2 accepted",
      sourceDomain: "MILESTONES",
      objectVersion: "[MILESTONE] M2",
      actor: "[BUYER · REVIEWER]",
      authority: "[ACCEPTANCE AUTHORITY]",
      time: "[Authoritative time] · [timezone]",
      result: "MILESTONE 2 ACCEPTED",
    },
  },
  {
    id: "policy-evaluation",
    title: "Policy evaluation recorded",
    domain: "Policy Engine",
    timeLabel: "[time]",
    statusText: "Current",
    statusBadgeClass: "bg-[#E6F4F1] text-[#0E5A44] border border-[#34D1BF]/40",
    detail: {
      title: "Policy evaluation recorded",
      sourceDomain: "POLICY ENGINE",
      objectVersion: "[POLICY] SCOPE V2",
      actor: "[SYSTEM WORKER]",
      authority: "[ORGANIZATION POLICY REF]",
      time: "[Authoritative time] · [timezone]",
      result: "POLICY EVALUATED",
    },
  },
  {
    id: "release-changed",
    title: "Release state changed",
    domain: "Payment source",
    timeLabel: "[time]",
    statusText: "Superseded",
    statusBadgeClass: "bg-[#FEF3C7] text-amber-900 border border-amber-200",
    detail: {
      title: "Release state changed",
      sourceDomain: "PAYMENT SOURCE",
      objectVersion: "[PAYMENT] ESCROW V1",
      actor: "[FINANCE SYSTEM]",
      authority: "[ESCROW POLICY REF]",
      time: "[Authoritative time] · [timezone]",
      result: "RELEASE SUPERSEDED",
    },
  },
  {
    id: "dispute-event",
    title: "Dispute case event",
    domain: "Dispute Resolution",
    timeLabel: "[time]",
    statusText: "Restricted",
    statusBadgeClass: "bg-rose-50 text-rose-700 border border-rose-200",
    detail: {
      title: "Dispute case event",
      sourceDomain: "DISPUTE RESOLUTION",
      objectVersion: "[DISPUTE] CASE V1",
      actor: "[RESTRICTED ACTOR]",
      authority: "[PRIVACY POLICY REF]",
      time: "[Authoritative time] · [timezone]",
      result: "ACCESS RESTRICTED",
    },
  },
];

export default function ReadingAnAuditEventSection() {
  const [activeEventId, setActiveEventId] = useState<string>("sow-approved");

  const activeEvent =
    AUDIT_EVENTS.find((e) => e.id === activeEventId) || AUDIT_EVENTS[0];

  return (
    <section
      id="reading-an-audit-event"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              READING AN AUDIT EVENT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-3">
            Every row keeps <br />
            <span className="text-[#0E5A44]">its source lineage.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-xl leading-relaxed">
            An illustrative specialist view — select an event to open its
            detail.
          </p>
        </div>

        {/* Interactive Split View Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_24px_#0000000F]">
          {/* Left Column: Engagement Events List */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-black/10">
              <span className="font-mono text-xs font-bold text-[#111827]">
                Engagement events · example
              </span>
              <span className="font-mono text-[10px] font-semibold text-gray-500 uppercase">
                Permitted events only
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {AUDIT_EVENTS.map((event) => {
                const isActive = activeEventId === event.id;

                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setActiveEventId(event.id)}
                    className={`w-full p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between text-left ${
                      isActive
                        ? "bg-[#E6F4F1]/70 border-[#0E5A44] shadow-xs"
                        : "bg-white border-black/10 hover:border-black/20 hover:bg-black/5"
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-[#111827] leading-snug">
                        {event.title}
                      </span>
                      <span className="font-mono text-[11px] text-gray-500">
                        {event.domain} · {event.timeLabel}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 ${event.statusBadgeClass}`}
                    >
                      {event.statusText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Event Detail Inspector Card */}
          <div className="lg:col-span-6 rounded-2xl p-6 sm:p-8 border border-black/10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <h3 className="text-xl font-bold text-[#111827] tracking-tight border-b border-black/10 pb-4">
                {activeEvent.detail.title}
              </h3>

              <div className="grid grid-cols-1 gap-4 font-mono text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-black/10 gap-1">
                  <span className="text-gray-400 font-semibold tracking-wider text-[10px]">
                    SOURCE DOMAIN
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeEvent.detail.sourceDomain}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-black/10 gap-1">
                  <span className="text-gray-400 font-semibold tracking-wider text-[10px]">
                    OBJECT / VERSION
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeEvent.detail.objectVersion}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-black/10 gap-1">
                  <span className="text-gray-400 font-semibold tracking-wider text-[10px]">
                    ACTOR
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeEvent.detail.actor}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-black/10 gap-1">
                  <span className="text-gray-400 font-semibold tracking-wider text-[10px]">
                    AUTHORITY
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeEvent.detail.authority}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-black/10 gap-1">
                  <span className="text-gray-400 font-semibold tracking-wider text-[10px]">
                    TIME
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeEvent.detail.time}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 gap-1">
                  <span className="text-gray-400 font-semibold tracking-wider text-[10px]">
                    RESULT
                  </span>
                  <span className="text-[#0E5A44] font-bold">
                    {activeEvent.detail.result}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/audit/source-record"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111827] hover:bg-black text-xs font-semibold text-white transition-colors cursor-pointer shadow-xs group"
              >
                <span>Open source record</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
