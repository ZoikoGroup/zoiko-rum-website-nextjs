"use client";
import React, { useState } from "react";
import Image from "next/image";
import { AlertTriangle, ArrowRight } from "lucide-react";

interface EdgeCaseItem {
  id: string;
  number: string;
  title: string;
  statusBadge: string;
  statusDescription: string;
  requiredBehavior: string;
  nextStep: string;
}

const EDGE_CASES: EdgeCaseItem[] = [
  {
    id: "double-click",
    number: "01",
    title: "Double-click / repeat submit",
    statusBadge: "Processing",
    statusDescription:
      "Duplicate request detected — idempotent execution active.",
    requiredBehavior:
      "MAINTAIN EXISTING OPERATION; DO NOT CREATE DUPLICATE CHARGES.",
    nextStep: "WAIT FOR THE FIRST OPERATION TO RESOLVE.",
  },
  {
    id: "browser-closed",
    number: "02",
    title: "Browser closed after submit",
    statusBadge: "Processing",
    statusDescription:
      "Transaction submitted but client connection closed before redirect.",
    requiredBehavior:
      "REMAIN PROCESSING; RELY ON SERVER-TO-SERVER WEBHOOK OR POLL.",
    nextStep: "DO NOT RE-INITIATE UNTIL STATUS TIMEOUT OR SOURCE CONFIRMATION.",
  },
  {
    id: "redirect-success",
    number: "03",
    title: "Redirect says success",
    statusBadge: "Processing",
    statusDescription:
      "The provider redirect reported success, but the source is not final.",
    requiredBehavior:
      "REMAIN PROCESSING; NEVER FUNDING CONFIRMED FROM THE REDIRECT ALONE.",
    nextStep: "WAIT FOR SOURCE CONFIRMATION.",
  },
  {
    id: "webhook-delayed",
    number: "04",
    title: "Webhook delayed",
    statusBadge: "Processing",
    statusDescription:
      "Webhook event delivery is delayed by the provider network.",
    requiredBehavior:
      "MAINTAIN CURRENT STATE AND POLL AUTHORITATIVE ENDPOINT IF NEEDED.",
    nextStep: "CHECK LEDGER OR RETRY STATUS SYNCHRONIZATION.",
  },
  {
    id: "funding-failed",
    number: "05",
    title: "Funding failed",
    statusBadge: "Failed",
    statusDescription:
      "The financial source declined or rejected the transaction.",
    requiredBehavior:
      "MARK STATE AS FAILED; PRESERVE AUDIT TRAIL AND ERROR REASON.",
    nextStep: "REVIEW FAILURE CAUSE AND INITIATE NEW REVIEW IF APPLICABLE.",
  },
  {
    id: "approval-revoked",
    number: "06",
    title: "Approval revoked mid-flow",
    statusBadge: "Blocked",
    statusDescription:
      "Governing approval was revoked while the payment was in flight.",
    requiredBehavior:
      "HALT EXECUTION; PREVENT SETTLEMENT UPON REVOCATION NOTICE.",
    nextStep: "RE-VERIFY GOVERNING SCOPE AND APPROVAL STATUS.",
  },
  {
    id: "partial-funding",
    number: "07",
    title: "Partial funding",
    statusBadge: "Partial",
    statusDescription:
      "Source confirmed only a partial amount of the total obligation.",
    requiredBehavior:
      "KEEP OBLIGATION SPLIT OR MARK PARTIALLY FUNDED UNTIL BALANCED.",
    nextStep: "CHECK REMAINING BALANCE REQUIREMENTS.",
  },
  {
    id: "conflicting-source",
    number: "08",
    title: "Conflicting source results",
    statusBadge: "Conflict",
    statusDescription:
      "Multiple payment sources returned conflicting confirmation states.",
    requiredBehavior: "FLAG CONFLICT FOR MANUAL REVIEW; DO NOT AUTO-RESOLVE.",
    nextStep: "AUDIT LOGS AND RECONCILE WITH FINANCIAL INSTITUTION.",
  },
] as const;

export default function FailuresRecovery(): React.JSX.Element {
  const [selectedId, setSelectedId] = useState<string>("redirect-success");
  const activeCase =
    EDGE_CASES.find((c) => c.id === selectedId) || EDGE_CASES[2];

  return (
    <section
      id="refunds"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FAILURES & RECOVERY
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight">
              Delayed, failed or conflicted{" "}
              <span className="text-[#0E5A44]">— always explainable.</span>
            </h2>
          </div>

          <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-widest font-mono pb-2">
            Pick an edge case.
          </div>
        </div>

        {/* Main Grid Layout: Left Interactive List, Right Details & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Edge Cases List */}
          <div className="lg:col-span-3 flex flex-col gap-2.5">
            {EDGE_CASES.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl text-left transition-all duration-200 border ${
                    isSelected
                      ? "bg-white border-black/15 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-black/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono font-bold text-[#9CA3AF] w-5">
                      {item.number}
                    </span>
                    <span
                      className={`text-sm sm:text-base font-bold ${isSelected ? "text-[#111827]" : "text-[#4B5563]"}`}
                    >
                      {item.title}
                    </span>
                  </div>
                  {isSelected && (
                    <ArrowRight className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Status Card, Two Sub-cards & Image */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            {/* Top Warning Banner */}
            <div className="bg-[#F6EFE0] border border-[#EBE0C9] rounded-2xl p-5 sm:p-6 flex items-start gap-3.5">
              <div className="w-5 h-5 rounded-full bg-[#E8DBBC] flex items-center justify-center shrink-0 mt-0.5">
                <AlertTriangle className="w-3.5 h-3.5 text-[#855B14]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-bold text-[#111827] mb-1">
                  {activeCase.statusBadge}
                </span>
                <p className="text-xs text-[#525252] leading-relaxed font-normal">
                  — {activeCase.statusDescription}
                </p>
              </div>
            </div>

            {/* Two Side-by-Side Behavior Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Required Behavior Card */}
              <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-2xs flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                    REQUIRED BEHAVIOR
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#111827] leading-relaxed font-mono">
                    {activeCase.requiredBehavior}
                  </p>
                </div>
              </div>

              {/* Your Next Step Card */}
              <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-2xs flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                    YOUR NEXT STEP
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#111827] leading-relaxed font-mono">
                    {activeCase.nextStep}
                  </p>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative w-full aspect-[12/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-[#0A192F]">
              <Image
                src="/images/fund/16.png"
                alt="Professional working on recovery and edge cases with laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
