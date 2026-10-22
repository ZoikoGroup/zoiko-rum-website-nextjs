"use client"
import React, { useState } from "react";
import Image from "next/image";

interface PaymentStage {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  currentState: {
    title: string;
    badge: string;
    engagement: string;
    affectedStage: string;
    sourceOwner: string;
    updated: string;
    reasonCategory: string;
    nextActor: string;
    primaryAction: string;
    secondaryAction: string;
  };
}

const PAYMENT_STAGES: PaymentStage[] = [
  {
    id: "funding",
    title: "Funding",
    description: "Didn't complete, still processing or looks wrong.",
    imageSrc: "/images/pay/2.png",
    imageAlt: "Funding review workspace",
    currentState: {
      title: "Current state · Funding",
      badge: "Processing",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Funding - Escrow Deposit",
      sourceOwner: "Billing & Escrow",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Wire transfer pending confirmation",
      nextActor: "Financial institution",
      primaryAction: "Verify wire details",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "release",
    title: "Release",
    description: "Unavailable, blocked, processing or unclear.",
    imageSrc: "/images/pay/3.jpg",
    imageAlt: "Release review workspace",
    currentState: {
      title: "Current state · Release",
      badge: "Approval required",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Release - M2 v4",
      sourceOwner: "Releases",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Release approval pending",
      nextActor: "Budget owner",
      primaryAction: "Open the approval request",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "professional-payout",
    title: "Professional payout",
    description: "Released, but payout is unclear.",
    imageSrc: "/images/pay/4.png",
    imageAlt: "Professional payout workspace",
    currentState: {
      title: "Current state · Professional payout",
      badge: "In flight",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Payout - M1 Settlement",
      sourceOwner: "Payouts",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Provider transfer processing",
      nextActor: "Payment gateway",
      primaryAction: "View payout reference",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "refund",
    title: "Refund",
    description: "Understand or track a refund/cancellation.",
    imageSrc: "/images/pay/5.png",
    imageAlt: "Refund review workspace",
    currentState: {
      title: "Current state · Refund",
      badge: "Review required",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Cancellation - Remaining Scope",
      sourceOwner: "Refunds & Disputes",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Cancellation review pending",
      nextActor: "Review board",
      primaryAction: "View refund impact",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "fees-billing",
    title: "Fees & billing",
    description: "A fee, charge, invoice or record is unclear.",
    imageSrc: "/images/pay/6.png",
    imageAlt: "Fees and billing workspace",
    currentState: {
      title: "Current state · Fees & billing",
      badge: "Normal",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Invoice - Service Fee v2",
      sourceOwner: "Billing",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Standard platform fee structure",
      nextActor: "System automated",
      primaryAction: "Download invoice",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "hold-dispute",
    title: "Hold / dispute",
    description: "A dispute or hold affects progression.",
    imageSrc: "/images/pay/7.png",
    imageAlt: "Hold and dispute workspace",
    currentState: {
      title: "Current state · Hold / dispute",
      badge: "Active flag",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Milestone 2 - Under Review",
      sourceOwner: "Trust & Safety",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Buyer delivery contest flagged",
      nextActor: "Arbitration team",
      primaryAction: "View dispute evidence",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "suspicious-unauthorized",
    title: "Suspicious / unauthorized",
    description: "Unfamiliar or security-sensitive activity.",
    imageSrc: "/images/pay/8.png",
    imageAlt: "Suspicious activity workspace",
    currentState: {
      title: "Current state · Suspicious / unauthorized",
      badge: "Security review",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Account Session / Access",
      sourceOwner: "Security Operations",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Unusual IP location login",
      nextActor: "Security team",
      primaryAction: "Secure account",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "access-permission",
    title: "Access / permission",
    description: "Can't view or do something expected.",
    imageSrc: "/images/pay/9.png",
    imageAlt: "Access and permission workspace",
    currentState: {
      title: "Current state · Access / permission",
      badge: "Restricted",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "Role Assignment - Contributor",
      sourceOwner: "Access Control",
      updated: "Evaluated [timestamp]",
      reasonCategory: "Role permission mismatch",
      nextActor: "Organization admin",
      primaryAction: "Request role upgrade",
      secondaryAction: "Open a support case",
    },
  },
  {
    id: "not-sure",
    title: "Not sure",
    description: "I can't tell, which stage is affected.",
    imageSrc: "/images/pay/10.png",
    imageAlt: "General payment inquiry workspace",
    currentState: {
      title: "Current state · General inquiry",
      badge: "Unclassified",
      engagement: "ENG—•••• · SOW v4",
      affectedStage: "General Engagement Overview",
      sourceOwner: "Support General",
      updated: "Evaluated [timestamp]",
      reasonCategory: "General payment question",
      nextActor: "Support triage",
      primaryAction: "Start triage chat",
      secondaryAction: "Open a support case",
    },
  },
] as const;

export default function ChoosePaymentIssue() {
  const [selectedId, setSelectedId] = useState<string>("release");
  const activeStage =
    PAYMENT_STAGES.find((s) => s.id === selectedId) || PAYMENT_STAGES[1];

  return (
    <section
      id="choose-issue"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CHOOSE THE PAYMENT ISSUE
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
              Start with the payment stage{" "}
              <span className="text-[#0E5A44]">that looks wrong.</span>
            </h2>
          </div>

          <div className="text-xs text-[#6B7280] font-normal max-w-xs leading-relaxed pb-2">
            Select an issue — the current-state check updates on the right.
            Example data.
          </div>
        </div>

        {/* Main Grid: Left 3x3 Grid of Cards, Right Live State Preview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3x3 Grid of Payment Stage Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {PAYMENT_STAGES.map((stage) => {
              const isSelected = stage.id === selectedId;
              return (
                <button
                  key={stage.id}
                  onClick={() => setSelectedId(stage.id)}
                  className={`text-left rounded-3xl overflow-hidden border transition-all duration-200 flex flex-col bg-white group cursor-pointer ${
                    isSelected
                      ? "border-[#0E5A44] ring-2 ring-[#0E5A44]/20 shadow-md"
                      : "border-black/10 hover:border-black/30 shadow-2xs"
                  }`}
                >
                  {/* Card Thumbnail Image */}
                  <div className="relative w-full aspect-[28/10] bg-gray-200 overflow-hidden">
                    <Image
                      src={stage.imageSrc}
                      alt={stage.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-4 flex flex-col justify-between flex-1 bg-white">
                    <h3 className="text-sm font-bold text-[#111827] mb-1">
                      {stage.title}
                    </h3>
                    <p className="text-[11px] text-[#6B7280] leading-relaxed font-normal">
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Interactive State Preview Card */}
          <div className="lg:col-span-5 flex flex-col gap-6 sticky top-24">
            {/* Main Interactive Card */}
            <div className="bg-white rounded-3xl border border-black/10 shadow-sm overflow-hidden flex flex-col">
              {/* Card Header */}
              <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between bg-transparent">
                <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                  {activeStage.currentState.title}
                </h3>
                <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[10px] font-bold px-3 py-1 rounded-full tracking-wider uppercase font-mono">
                  {activeStage.currentState.badge}
                </span>
              </div>

              {/* Data Rows */}
              <div className="p-6 flex flex-col divide-y divide-black/5 text-xs sm:text-sm">
                <div className="py-3 flex items-center justify-between">
                  <span className="text-[#6B7280]">Engagement</span>
                  <span className="font-semibold text-[#111827] font-mono text-xs">
                    {activeStage.currentState.engagement}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="text-[#6B7280]">Affected stage</span>
                  <span className="font-semibold text-[#111827]">
                    {activeStage.currentState.affectedStage}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="text-[#6B7280]">Source owner</span>
                  <span className="font-semibold text-[#111827]">
                    {activeStage.currentState.sourceOwner}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="text-[#6B7280]">Updated</span>
                  <span className="font-semibold text-[#111827] font-mono text-xs">
                    {activeStage.currentState.updated}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="text-[#6B7280]">Reason category</span>
                  <span className="font-semibold text-[#111827]">
                    {activeStage.currentState.reasonCategory}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="text-[#6B7280]">Next actor</span>
                  <span className="font-semibold text-[#111827]">
                    {activeStage.currentState.nextActor}
                  </span>
                </div>
              </div>

              {/* Footer (#FCFBF9 background) */}
              <div className="bg-[#FCFBF9] px-6 py-4 border-t border-black/10 flex items-center gap-3">
                <button className="bg-[#111827] hover:bg-black text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-xs">
                  {activeStage.currentState.primaryAction}
                </button>
                <button className="bg-white hover:bg-gray-50 border border-black/15 text-[#111827] text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-2xs">
                  {activeStage.currentState.secondaryAction}
                </button>
              </div>
            </div>

            {/* Bottom Authority Notice Box */}
            <div className="bg-white rounded-2xl border border-black/10 p-5 shadow-2xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono">
                  AUTHORITY
                </span>
              </div>
              <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                A support case records and routes the issue. It does not itself
                authorize movement of money or change the governing payment
                outcome.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
