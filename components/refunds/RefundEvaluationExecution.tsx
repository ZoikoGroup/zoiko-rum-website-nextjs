"use client";
import React, { useState } from "react";

interface RefundStateOption {
  id: string;
  label: string;
  description: string;
  isRecommended?: boolean;
}

const REFUND_STATES: RefundStateOption[] = [
  {
    id: "not-applicable",
    label: "Not Applicable",
    description: "No refund review applies to this cancellation path.",
  },
  {
    id: "review-required",
    label: "Review Required",
    description:
      "A refund review is relevant; basis and current payment state are being assessed.",
    isRecommended: true,
  },
  {
    id: "awaiting-authorization",
    label: "Awaiting Authorization",
    description:
      "Refund calculated but waiting for designated authority sign-off.",
  },
  {
    id: "approved",
    label: "Approved",
    description:
      "Refund approved by authorized role; pending execution pathway.",
  },
  {
    id: "processing",
    label: "Processing",
    description:
      "Refund submitted to payment provider; awaiting source confirmation.",
  },
  {
    id: "completed",
    label: "Completed",
    description:
      "Refund successfully settled and confirmed by the financial source.",
  },
  {
    id: "failed",
    label: "Failed",
    description:
      "Refund execution failed at payment provider; recovery action required.",
  },
  {
    id: "cancelled",
    label: "Cancelled",
    description: "Refund request was cancelled prior to execution.",
  },
] as const;

interface EvaluationSection {
  title: string;
  description: string;
  rule: string;
}

const EVALUATION_SECTIONS: EvaluationSection[] = [
  {
    title: "Relevance",
    description: "Whether a refund review applies to this cancellation.",
    rule: "Not every cancellation creates a refund.",
  },
  {
    title: "Basis",
    description:
      "Governing policy/term/config reference and current payment state.",
    rule: "No hidden support discretion.",
  },
  {
    title: "Amount",
    description:
      "Only an authoritative calculated/approved amount and currency.",
    rule: "No invented percentages or estimates.",
  },
  {
    title: "Authorization",
    description: "Who or what approved the refund, and required approvals.",
    rule: "Requester is not automatically authorizer.",
  },
  {
    title: "Execution",
    description: "Processing status and provider reference where applicable.",
    rule: "Approved $\neq$ completed.",
  },
  {
    title: "Failure",
    description:
      "A clear recovery path and whether the approved outcome stays valid.",
    rule: "No silent reversal on provider failure.",
  },
  {
    title: "Record",
    description: "Final transaction reference, decision event and audit link.",
    rule: "Durable record.",
  },
] as const;

export default function RefundEvaluationExecution(): React.JSX.Element {
  const [selectedStateId, setSelectedStateId] =
    useState<string>("review-required");
  const activeState =
    REFUND_STATES.find((s) => s.id === selectedStateId) || REFUND_STATES[1];

  return (
    <section
      id="refund"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section & Top Right Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            {/* Subtitle / Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                REFUND EVALUATION & EXECUTION
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight max-w-3xl">
              Approved is not completed.{" "}
              <span className="text-[#0E5A44]">Both are shown.</span>
            </h2>
          </div>

          {/* Top Right Help Button */}
          <div className="lg:pb-2">
            <button className="bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl transition-colors shadow-xs">
              Why is it still pending?
            </button>
          </div>
        </div>

        {/* Main Grid: Left Evaluation Rules List, Right Interactive State Machine Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Evaluation & Execution Rules List */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-[#141A21]">
            {EVALUATION_SECTIONS.map((section, index) => (
              <div
                key={index}
                className="py-6 first:pt-0 last:pb-0 flex flex-col gap-2"
              >
                <h3 className="text-sm font-bold text-[#111827] tracking-wide">
                  {section.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed font-normal">
                  {section.description}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#0E5A44] font-mono pt-0.5">
                  {section.rule}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Interactive State Selector Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-sm flex flex-col gap-6 sticky top-24">
            {/* Card Header & Recommended Badge */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono">
                REFUND CASE STATES
              </span>
              <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono">
                RECOMMENDED
              </span>
            </div>

            {/* State Buttons Grid */}
            <div className="flex flex-wrap gap-2">
              {REFUND_STATES.map((state) => {
                const isSelected = state.id === selectedStateId;
                return (
                  <button
                    key={state.id}
                    onClick={() => setSelectedStateId(state.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 border ${
                      isSelected
                        ? "bg-[#111827] text-white border-[#111827] shadow-xs"
                        : "bg-white text-[#374151] border-black/15 hover:border-black/30"
                    }`}
                  >
                    {state.label}
                  </button>
                );
              })}
            </div>

            {/* Active State Description Box */}
            <div className="bg-[#111827] text-white rounded-2xl p-5 shadow-sm flex flex-col gap-2">
              <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono">
                {activeState.label.toUpperCase()}
              </span>
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
                {activeState.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
