"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

type ApproverType = "approved" | "pending" | "locked";

type Model = {
  id: number;
  title: string;
  tag: string;
  recommended: boolean;
  approvers: { name: string; status: string; type: ApproverType }[];
  summary: { value: string; label: string } | null;
  completionRule: string;
  uxRequirement: string;
};

const models: Model[] = [
  {
    id: 1,
    title: "Sequential",
    tag: "SEQUENTIAL — STEPWISE ROUTING",
    recommended: false,
    approvers: [
      { name: "Approver A", status: "PENDING", type: "pending" },
      { name: "Approver B", status: "LOCKED", type: "locked" },
    ],
    summary: { value: "Step 1 of 2", label: "IN ORDER" },
    completionRule: "EACH STEP MUST COMPLETE BEFORE THE NEXT STEP ACTIVATES.",
    uxRequirement:
      "SHOW CURRENT ACTIVE STEP; PREVENT SKIPPING OR OUT-OF-ORDER ACTIONS.",
  },
  {
    id: 2,
    title: "Parallel — all required",
    tag: "PARALLEL — ALL REQUIRED",
    recommended: true,
    approvers: [
      { name: "Approver A", status: "APPROVED", type: "approved" },
      { name: "Approver B", status: "PENDING", type: "pending" },
      { name: "Approver C", status: "APPROVED", type: "approved" },
    ],
    summary: { value: "2 of 3", label: "ALL REQUIRED" },
    completionRule: "ALL REQUIRED APPROVERS IN THE STEP MUST APPROVE.",
    uxRequirement:
      "SHOW X OF Y DECISIONS; IDENTIFY PENDING ROLES WITHOUT UNNECESSARY PERSONAL DATA.",
  },
  {
    id: 3,
    title: "Any-of",
    tag: "ANY-OF — FLEXIBLE APPROVAL",
    recommended: false,
    approvers: [
      { name: "Approver A", status: "PENDING", type: "pending" },
      { name: "Approver B", status: "PENDING", type: "pending" },
    ],
    summary: { value: "0 of 1", label: "ANY ONE" },
    completionRule: "ANY ONE AUTHORIZED APPROVER WITHIN THE GROUP MAY DECIDE.",
    uxRequirement:
      "CLEARLY INDICATE THAT A SINGLE APPROVAL FULFILLS THE REQUIREMENT.",
  },
  {
    id: 4,
    title: "Quorum",
    tag: "QUORUM — THRESHOLD DECISION",
    recommended: false,
    approvers: [
      { name: "Approver A", status: "APPROVED", type: "approved" },
      { name: "Approver B", status: "PENDING", type: "pending" },
      { name: "Approver C", status: "PENDING", type: "pending" },
    ],
    summary: { value: "1 of 2", label: "QUORUM" },
    completionRule: "A SPECIFIED MINIMUM NUMBER OF APPROVERS MUST CONCUR.",
    uxRequirement: "DISPLAY PROGRESS TOWARDS THE REQUIRED QUORUM THRESHOLD.",
  },
  {
    id: 5,
    title: "Conditional branch",
    tag: "CONDITIONAL BRANCH — DYNAMIC ROUTING",
    recommended: false,
    approvers: [
      { name: "Specialist Approver", status: "PENDING", type: "pending" },
    ],
    summary: null,
    completionRule:
      "ROUTE DYNAMICALLY BASED ON CONTRACT METADATA, VALUE, OR JURISDICTION.",
    uxRequirement: "SHOW WHY THIS ROUTE WAS SELECTED BY GOVERNING POLICY.",
  },
];

const approverStyles: Record<ApproverType, string> = {
  approved:
    "bg-[#143530] border-[#25574F] shadow-[0_0_0_1px_rgba(54,179,168,0.04)]",
  pending:
    "bg-[#1B201E] border-[#3A413E] shadow-[0_0_24px_rgba(255,255,255,0.05)]",
  locked: "bg-[#12171D] border-[#1F2630] opacity-60",
};

const footerItems = [
  {
    title: "Authority type",
    body: "Role or authority scope — not a free-form job title.",
  },
  {
    title: "Decision set",
    body: "Approve, reject, return for changes; optionally request context.",
  },
  {
    title: "Due handling",
    body: "Due date, reminders and escalation. No auto-approval by timeout.",
  },
  {
    title: "Conflict rule",
    body: "Optional separation-of-duties check — never silently waived.",
  },
];

export default function MultiLevelRoutingModels() {
  const [selectedModel, setSelectedModel] = useState<number>(2);
  const current = models.find((m) => m.id === selectedModel) ?? models[1];

  return (
    <section className="w-full bg-[#F6F4EE] px-6 py-12 font-sans text-[#14181F] antialiased md:px-[62px]">
      <div className="mx-auto flex w-full max-w-[1316px] flex-col">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-6 bg-[#0B6B63]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B6B63]">
                Multi-level routing models
              </span>
            </div>
            <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[54px]">
              Five ways a decision
              <span className="block text-[#0B6B63]">can travel.</span>
            </h1>
          </div>

          <p className="mb-2 max-w-[420px] text-sm leading-[1.6] text-[#5E625F] md:mr-0 md:w-[420px] md:text-left">
            Recommended routing patterns. They appear in the product only where
            implemented and approved.
          </p>
        </div>

        {/* Interactive grid */}
        <div className="grid w-full grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_2.05fr]">
          {/* Model list */}
          <div className="flex flex-col gap-2">
            {models.map((model) => {
              const isActive = selectedModel === model.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setSelectedModel(model.id)}
                  aria-pressed={isActive}
                  className={`flex h-[58px] w-full cursor-pointer items-center justify-between rounded-[14px] border px-[18px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6B63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EE] ${
                    isActive
                      ? "border-[#12171D] bg-[#12171D] text-white"
                      : "border-[#E7E3D9] bg-white text-[#14181F] hover:border-[#C9C4B6]"
                  }`}
                >
                  <span className="text-[15px] font-medium">{model.title}</span>
                  <ArrowRight
                    className={`h-4 w-4 ${
                      isActive ? "text-white" : "text-[#6B6F6C]"
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              );
            })}
          </div>

          {/* Console */}
          <div className="relative flex min-h-[423px] flex-col overflow-hidden rounded-[30px] bg-[#0B0F14] px-[30px] pb-[30px] pt-[30px] text-white">
            {/* Top bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-px w-4 bg-[#2FA89C]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2FA89C]">
                  {current.tag}
                </span>
              </div>
              {current.recommended && (
                <span className="rounded-[4px] border border-[#6B5A2E] bg-[#2A2316] px-2 py-[3px] font-mono text-[9px] uppercase tracking-[0.1em] text-[#D9B46A]">
                  Recommended
                </span>
              )}
            </div>

            {/* Diagram */}
            <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8 sm:flex-row sm:gap-0">
              {/* Request */}
              <div className="flex h-12 w-[128px] items-center justify-center rounded-[12px] border border-[#1F5750] bg-[#12302D]">
                <span className="text-[13px] font-medium text-[#E8F3F1]">
                  Request
                </span>
              </div>

              {/* Solid connector */}
              <div className="hidden h-px w-[45px] bg-[#2FA89C] sm:block" />

              {/* Approvers */}
              <div className="flex w-[148px] flex-col gap-2 sm:w-auto">
                {current.approvers.map((appr, idx) => (
                  <div
                    key={idx}
                    className={`flex h-16 min-w-[123px] flex-col items-center justify-center rounded-[12px] border px-3 text-center ${approverStyles[appr.type]}`}
                  >
                    <span className="text-[13px] font-medium text-white">
                      {appr.name}
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9AA3AB]">
                      {appr.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dashed connector + summary */}
              {current.summary && (
                <>
                  <div className="hidden w-[50px] border-t border-dashed border-white/30 sm:block" />
                  <div className="flex h-16 w-[125px] flex-col items-center justify-center rounded-[12px] border border-white/10 bg-white/[0.04] text-center opacity-70">
                    <span className="text-[13px] font-medium text-[#C9CED3]">
                      {current.summary.value}
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#6E7780]">
                      {current.summary.label}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Rules */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex min-h-[81px] flex-col gap-2 rounded-[12px] border border-[#1E2631] bg-[#111720] p-[15px]">
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#7E8791]">
                  Completion rule
                </span>
                <span className="font-mono text-[10.5px] uppercase leading-[1.6] tracking-[0.04em] text-[#D6DADE]">
                  {current.completionRule}
                </span>
              </div>
              <div className="flex min-h-[81px] flex-col gap-2 rounded-[12px] border border-[#1E2631] bg-[#111720] p-[15px]">
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#7E8791]">
                  UX requirement
                </span>
                <span className="font-mono text-[10.5px] uppercase leading-[1.6] tracking-[0.04em] text-[#D6DADE]">
                  {current.uxRequirement}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer columns */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {footerItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-1 border-t border-[#DAD6CA] pt-5"
            >
              <span className="text-[13px] font-semibold text-[#14181F]">
                {item.title}
              </span>
              <p className="text-[14px] leading-[1.5] text-[#5E625F]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
