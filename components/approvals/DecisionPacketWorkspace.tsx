"use client";

import React, { useState } from "react";

export default function DecisionPacketWorkspace() {
  const [isStale, setIsStale] = useState(false);

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                DECISION PACKET · APPROVER WORKSPACE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Everything needed to decide —{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                in one place.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Try a decision. Returns and rejections need a reason, and a newer
            version blocks decisions on stale context.
          </p>
        </div>

        {/* Main Form Container - Outer White Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-6 w-full">
          {/* Top Title Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE6DD]">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-semibold text-[#1A1A1A]">
                Contract approval · Contract v4 + SOW v2
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                In review
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                ILLUSTRATIVE
              </span>
            </div>

            <button
              onClick={() => setIsStale(!isStale)}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-[#FFFFFF] hover:bg-[#EFECE6] text-[#1A1A1A] border border-[#E2DDD3] shadow-sm transition-all self-start sm:self-auto"
            >
              Simulate a newer version
            </button>
          </div>

          {/* 3-Column Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
            {/* Column 1: CONTEXT (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase font-semibold">
                CONTEXT
              </span>

              {/* Engagement + Object */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  ENGAGEMENT + OBJECT
                </span>
                <span className="text-xs font-semibold text-[#1A1A1A]">
                  External Finance Advisory
                </span>
                <span className="text-[11px] text-[#555555]">
                  Contract v4 + SOW v2 · owner: Requester
                </span>
              </div>

              {/* Professional / Firm */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  PROFESSIONAL / FIRM
                </span>
                <span className="text-xs font-medium text-[#1A1A1A]">
                  Example Advisory LLC (demo)
                </span>
              </div>

              {/* Commercial Context */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  COMMERCIAL CONTEXT - AUTHORIZED
                </span>
                <span className="text-xs font-mono text-[#333333]">
                  [Amount] · cost center [ID]
                </span>
              </div>

              {/* Jurisdiction / Service */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  JURISDICTION / SERVICE
                </span>
                <span className="text-xs text-[#333333]">
                  Regulated advisory - [jurisdiction]
                </span>
              </div>
            </div>

            {/* Column 2: DECISION (6 cols) */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase font-semibold">
                DECISION
              </span>

              {/* Why Approval is Required */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  WHY APPROVAL IS REQUIRED
                </span>
                <p className="text-xs text-[#333333] leading-relaxed">
                  Policy Profile &ldquo;Regulated Advisory&rdquo; v6 requires
                  legal review for this service category · commercial threshold
                  crossed.
                </p>
              </div>

              {/* Material Changes Diff */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-3">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  MATERIAL CHANGES · V3 &rarr; V4
                </span>

                <div className="flex flex-col gap-2 font-mono text-[11px]">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EAE6DD]">
                    <span className="text-[#777777]">FEE CAP</span>
                    <span className="line-through text-[#999999]">
                      {"{PRIOR CAP}"}
                    </span>
                    <span className="text-[#1A1A1A] font-medium">
                      {"{NEW CAP}"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#EAE6DD]">
                    <span className="text-[#777777]">LIABILITY</span>
                    <span className="line-through text-[#999999]">
                      CLAUSE 9 (PRIOR)
                    </span>
                    <span className="text-[#1A1A1A] font-medium">
                      CLAUSE 9 (REVISED)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#777777]">DELIVERY</span>
                    <span className="line-through text-[#999999]">
                      {"{PRIOR DATE}"}
                    </span>
                    <span className="text-[#1A1A1A] font-medium">
                      {"{NEW DATE}"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decision Impact */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  DECISION IMPACT
                </span>
                <p className="text-xs text-[#333333] leading-relaxed">
                  If approved, Legal&rsquo;s step completes and execution
                  readiness is signaled to Contracts. Signature remains a
                  Contracts action.
                </p>
              </div>

              {/* AI Banner Note */}
              <div className="rounded-2xl p-3.5 border border-dashed border-[#C5DFDC] bg-[#EAF2F0]/50 text-[11px] text-[#555555]">
                <span className="font-semibold text-[#0A6660]">
                  AI-generated summary.
                </span>{" "}
                Review the source contract, policy explanation and evidence
                before deciding.
              </div>

              {/* Decision Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap pt-2">
                <button className="bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-5 py-2.5 rounded-xl transition-all shadow-sm">
                  Approve
                </button>
                <button className="bg-white hover:bg-[#EFECE6] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-4 py-2.5 rounded-xl transition-all shadow-sm">
                  Return for changes
                </button>
                <button className="bg-white hover:bg-[#EFECE6] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-4 py-2.5 rounded-xl transition-all shadow-sm">
                  Reject
                </button>
                <button className="bg-white hover:bg-[#EFECE6] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-4 py-2.5 rounded-xl transition-all shadow-sm">
                  Request context
                </button>
              </div>
            </div>

            {/* Column 3: ROUTE (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase font-semibold">
                ROUTE
              </span>

              {/* Route Steps Stack */}
              <div className="flex flex-col gap-2">
                <div className="bg-white rounded-xl p-3 border border-[#E6E2D8] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A1A1A]">
                    1 · Procurement Lead
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EAF2F0] text-[#0A6660] border border-[#C5DFDC]">
                    Approved
                  </span>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#E6E2D8] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A1A1A]">
                    2a · Budget Owner
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EAF2F0] text-[#0A6660] border border-[#C5DFDC]">
                    Approved
                  </span>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#E6E2D8] flex items-center justify-between text-xs ring-1 ring-[#1A1A1A]">
                  <span className="font-semibold text-[#1A1A1A]">
                    2b · Legal (you)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                    In review
                  </span>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#E6E2D8] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#555555]">
                    3 · Execution readiness
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-neutral-100 text-[#777777] border border-[#E6E2D8]">
                    Upcoming
                  </span>
                </div>
              </div>

              {/* Authority Basis */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  AUTHORITY BASIS
                </span>
                <span className="text-xs text-[#333333]">
                  Organization approval policy · legal review role
                </span>
              </div>

              {/* Deadline / Escalation */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  DEADLINE / ESCALATION
                </span>
                <span className="text-xs text-[#333333] leading-relaxed">
                  Due Oct 2 · reminder, then approved escalation contact. Never
                  auto-approves.
                </span>
              </div>

              {/* Audit Preview */}
              <div className="bg-white rounded-2xl p-4 border border-[#E6E2D8] flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  AUDIT PREVIEW
                </span>
                <span className="text-xs text-[#333333]">
                  Decision, actor, authority basis, version, timestamp
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
