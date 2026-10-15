"use client";

import React, { useState } from "react";

export default function ApprovalPlan() {
  const [selectedStage, setSelectedStage] = useState(2);

  const stages = [
    {
      id: 1,
      title: "Procurement Lead",
      subtitle: "Required · sequential",
      badge: "Approved",
      badgeStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      routingMode: "SEQUENTIAL · SINGLE REQUIRED",
      requiredAuthority: "PROCUREMENT LEAD ROLE",
      completion: "SINGLE APPROVAL REQD",
      status: "APPROVED",
    },
    {
      id: 2,
      title: "Budget Owner + Legal",
      subtitle: "Required · parallel · all required",
      badge: "1 of 2",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      routingMode: "PARALLEL · ALL REQUIRED",
      requiredAuthority: "COMMERCIAL AUTHORITY + LEGAL REVIEW ROLE",
      completion: "BOTH MUST APPROVE",
      status: "1 OF 2",
    },
    {
      id: 3,
      title: "Execution readiness checkpoint",
      subtitle: "System state, not an approver",
      badge: "Upcoming",
      badgeStyle: "bg-neutral-100 text-[#777777] border-[#E6E2D8]",
      routingMode: "SYSTEM CHECKPOINT",
      requiredAuthority: "AUTOMATED VALIDATION",
      completion: "ALL PRE-CONDITIONS MET",
      status: "UPCOMING",
    },
  ];

  const planRecords = [
    {
      title: "Decision request ID",
      description: "Stable, with no sensitive meaning encoded.",
    },
    {
      title: "Subject + version",
      description: "The exact authoritative object reference.",
    },
    {
      title: "Trigger",
      description: "Rule/version or explicit manual authority.",
    },
    {
      title: "Plan version",
      description: "Immutable; changes create a re-plan event.",
    },
    {
      title: "Steps",
      description: "Order, mode, authority, completion condition.",
    },
    {
      title: "Current state",
      description: "Pending, in review, completed, blocked...",
    },
    {
      title: "Evidence refs",
      description: "Pointers — not cloned sensitive content.",
    },
    {
      title: "Downstream action",
      description: "What may proceed after completion.",
    },
  ];

  const currentStageDetails =
    stages.find((s) => s.id === selectedStage) || stages[1];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                APPROVAL PLAN
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              The resolved route{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                for one decision.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            An Approval Plan is derived from authorized rules and context, then
            frozen for the request unless a governed re-plan event occurs.
            Select a stage.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Interactive Approval Plan Card */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-6">
            {/* Form Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE6DD]">
              <div>
                <h3 className="text-sm font-semibold text-[#1A1A1A]">
                  Approval Plan · Plan version 3
                </h3>
                <span className="font-mono text-[10px] text-[#777777] uppercase block mt-0.5">
                  Recommended implementation · illustrative
                </span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] self-start sm:self-auto">
                In progress · Stage {selectedStage}
              </span>
            </div>

            {/* Context Fields */}
            <div className="flex flex-col gap-3 pb-2">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
                <span className="sm:col-span-3 font-mono text-[10px] text-[#777777] uppercase tracking-wider">
                  TRIGGER
                </span>
                <span className="sm:col-span-9 font-medium text-[#1A1A1A]">
                  Contract v4 submitted for execution readiness
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
                <span className="sm:col-span-3 font-mono text-[10px] text-[#777777] uppercase tracking-wider">
                  POLICY INPUTS
                </span>
                <span className="sm:col-span-9 font-medium text-[#1A1A1A]">
                  Regulated Advisory v6 · Spend Control v2
                </span>
              </div>
            </div>

            {/* Stage Steps Visual Sequence */}
            <div className="flex flex-col gap-3 relative my-2">
              {/* Vertical connecting line */}
              <div className="absolute left-6 top-8 bottom-8 w-[1px] bg-[#E2DDD3] z-0" />

              {stages.map((stage) => {
                const isSelected = selectedStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setSelectedStage(stage.id)}
                    className={`relative z-10 text-left rounded-2xl p-4 transition-all duration-200 border flex items-center justify-between shadow-sm cursor-pointer ${
                      isSelected
                        ? "bg-white border-[#1A1A1A] ring-1 ring-[#1A1A1A]"
                        : "bg-white/80 hover:bg-white border-[#E6E2D8]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-semibold ${
                          isSelected
                            ? "bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]"
                            : "bg-[#EAE6DD] text-[#555555]"
                        }`}
                      >
                        {stage.id}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                          {stage.title}
                        </span>
                        <span className="text-[11px] text-[#777777]">
                          {stage.subtitle}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${stage.badgeStyle}`}
                    >
                      {stage.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Rules Panels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#EAE6DD]">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  FALLBACK
                </span>
                <span className="text-xs text-[#333333] leading-tight">
                  Authorized delegate where active
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  ESCALATION
                </span>
                <span className="text-xs text-[#333333] leading-tight">
                  Reminder &rarr; approved escalation contact · no auto-approval
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase">
                  REAPPROVAL
                </span>
                <span className="text-xs text-[#333333] leading-tight">
                  Material contract fields changed &rarr; new request, prior
                  approval superseded
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Stage Inspector & Plan Records Grid */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            {/* Dark Inspector Box */}
            <div className="bg-[#0B0F17] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 flex flex-col gap-6">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1px] bg-[#36B3A8]"></span>
                  <span className="text-[#36B3A8] font-mono text-[10px] tracking-widest uppercase">
                    STAGE {currentStageDetails.id}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {currentStageDetails.title}
                </h3>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col gap-1">
                  <span className="font-mono text-[9px] text-[#9CA3AF] tracking-widest uppercase">
                    ROUTING MODE
                  </span>
                  <span className="text-xs font-mono font-medium text-white">
                    {currentStageDetails.routingMode}
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col gap-1">
                  <span className="font-mono text-[9px] text-[#9CA3AF] tracking-widest uppercase">
                    REQUIRED AUTHORITY
                  </span>
                  <span className="text-xs font-mono font-medium text-white">
                    {currentStageDetails.requiredAuthority}
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col gap-1">
                  <span className="font-mono text-[9px] text-[#9CA3AF] tracking-widest uppercase">
                    COMPLETION
                  </span>
                  <span className="text-xs font-mono font-medium text-white">
                    {currentStageDetails.completion}
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col gap-1">
                  <span className="font-mono text-[9px] text-[#9CA3AF] tracking-widest uppercase">
                    STATUS
                  </span>
                  <span className="text-xs font-mono font-medium text-[#36B3A8]">
                    {currentStageDetails.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Plan Records 2-Column Grid */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="w-4 h-[1px] bg-[#0A6660]"></span>
                <span className="font-mono text-[10px] text-[#0A6660] tracking-widest uppercase font-semibold">
                  EVERY PLAN RECORDS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {planRecords.map((record, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-4 border border-[#E6E2D8] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <h4 className="text-xs font-semibold text-[#1A1A1A] mb-1">
                        {record.title}
                      </h4>
                      <p className="text-[11px] text-[#555555] leading-relaxed">
                        {record.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
