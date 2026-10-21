"use client"
import React, { useState } from "react";
import Image from "next/image";

interface StageTab {
  id: string;
  label: string;
  kicker: string;
  heading: string;
  whatWeCheck: string;
  ownerRoute: string;
  never: string;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
}

const STAGE_TABS: StageTab[] = [
  {
    id: "funding",
    label: "Funding",
    kicker: "FUNDING SUPPORT",
    heading: "Funding didn't complete or looks wrong.",
    whatWeCheck:
      "FUNDING STATE, OPERATION REFERENCE, PROVIDER CURRENTNESS AND DUPLICATE-SAFE RETRY ELIGIBILITY.",
    ownerRoute:
      "MILESTONE FUNDING / PAYMENTS; SUPPORT RECONCILIATION WHEN THE SOURCE IS DELAYED.",
    never: 'A REDIRECT "SUCCESS" IS NEVER TREATED AS FUNDED.',
    buttonText: "Check funding status",
    imageSrc: "/images/pay/17.png",
    imageAlt: "Professional reviewing funding status on laptop",
  },
  {
    id: "release",
    label: "Release",
    kicker: "RELEASE SUPPORT",
    heading: "Milestone release unavailable or held.",
    whatWeCheck:
      "APPROVAL WORKFLOW STATE, AUTHORIZED BUDGET OWNER PERMISSIONS, AND ACCORDED MILESTONE SCOPE.",
    ownerRoute:
      "BUDGET OWNER / GOVERNING ROLE; SUPPORT ROUTES APPROVAL REQUEST WITHOUT OVERRIDING.",
    never: "SUPPORT NEVER RELEASES FUNDS WITHOUT EXPLICIT GOVERNING APPROVAL.",
    buttonText: "Check release status",
    imageSrc: "/images/pay/18.png",
    imageAlt: "Team member reviewing milestone release request",
  },
  {
    id: "payout",
    label: "Payout",
    kicker: "PAYOUT SUPPORT",
    heading: "Payout released but not received.",
    whatWeCheck:
      "PROVIDER SETTLEMENT STATE, PAYOUT DESTINATION VALIDATION, AND SETTLEMENT TIMESTAMPS.",
    ownerRoute:
      "PAYOUT SPECIALIST / FINANCIAL GATEWAY; SUPPORT DIAGNOSES TRANSACTION TRACKING.",
    never:
      "UNRECONCILED PROVIDER STATES ARE NEVER RELABELLED AS COMPLETED PAYOUTS.",
    buttonText: "Check payout status",
    imageSrc: "/images/pay/19.png",
    imageAlt: "Professional checking payout settlement records",
  },
  {
    id: "refund",
    label: "Refund",
    kicker: "REFUND SUPPORT",
    heading: "Refund or cancellation in progress.",
    whatWeCheck:
      "CANCELLATION IMPACT PREVIEW, UNUSED SCOPE RECONCILIATION, AND GOVERNING TERMS.",
    ownerRoute:
      "DISPUTE & REFUND BOARD; SUPPORT ROUTES EVALUATION WITH SAFE AUDIT EVIDENCE.",
    never:
      "CANCELLED MILESTONES ARE NEVER REFUNDED WITHOUT GOVERNING COMPLIANCE REVIEW.",
    buttonText: "Check refund status",
    imageSrc: "/images/pay/20.png",
    imageAlt: "Colleagues discussing refund and cancellation terms",
  },
  {
    id: "fees-billing",
    label: "Fees & billing",
    kicker: "BILLING SUPPORT",
    heading: "Unexpected fee or invoice query.",
    whatWeCheck:
      "PROGRAM CONFIGURATION, APPLICABLE FEE SCHEDULE, AND HISTORICAL INVOICE ENTITLEMENTS.",
    ownerRoute:
      "BILLING OPERATIONS; SUPPORT PROVIDES BREAKDOWN AND OFFICIAL INVOICE LINKS.",
    never:
      "ESTIMATED BILLING NUMBERS ARE NEVER FABRICATED OUTSIDE AUTHORITATIVE RECORDS.",
    buttonText: "Check billing status",
    imageSrc: "/images/pay/21.png",
    imageAlt: "Financier reviewing billing invoices and fees",
  },
] as const;

export default function StageOwnersSupport() {
  const [activeTabId, setActiveTabId] = useState<string>("funding");
  const activeTab =
    STAGE_TABS.find((tab) => tab.id === activeTabId) || STAGE_TABS[0];

  return (
    <section
      id="support-by-stage"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              SUPPORT BY PAYMENT STAGE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
            Each stage, <span className="text-[#0E5A44]">its own owner.</span>
          </h2>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="bg-[#EAE8E1] p-1.5 rounded-2xl flex items-center gap-1 overflow-x-auto mb-10 border border-black/5">
          {STAGE_TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-white text-[#111827] shadow-sm"
                    : "text-[#6B7280] hover:text-[#111827] bg-transparent"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Box: Left Image, Right Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Image Container */}
          <div className="lg:col-span-5 relative w-full">
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-md border border-black/5 bg-gray-200">
              <Image
                src={activeTab.imageSrc}
                alt={activeTab.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Tab Content Details */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Kicker Header */}
              <div className="flex items-center gap-2 mb-3">
                <span className="w-3 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-[11px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono">
                  {activeTab.kicker}
                </span>
              </div>

              {/* Stage Main Heading */}
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#111827] tracking-tight leading-snug mb-8">
                {activeTab.heading}
              </h3>

              {/* Data Specifications List */}
              <div className="flex flex-col divide-y divide-black/10 border-t border-b border-black/10 mb-8 font-mono text-xs">
                {/* WHAT WE CHECK */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                  <span className="sm:col-span-4 font-bold text-[#6B7280] uppercase tracking-wider">
                    WHAT WE CHECK
                  </span>
                  <span className="sm:col-span-8 text-[#111827] leading-relaxed uppercase">
                    {activeTab.whatWeCheck}
                  </span>
                </div>

                {/* OWNER / ROUTE */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                  <span className="sm:col-span-4 font-bold text-[#6B7280] uppercase tracking-wider">
                    OWNER / ROUTE
                  </span>
                  <span className="sm:col-span-8 text-[#111827] leading-relaxed uppercase">
                    {activeTab.ownerRoute}
                  </span>
                </div>

                {/* NEVER */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                  <span className="sm:col-span-4 font-bold text-[#855B14] uppercase tracking-wider">
                    NEVER
                  </span>
                  <span className="sm:col-span-8 text-[#855B14] leading-relaxed uppercase font-semibold">
                    {activeTab.never}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Primary Action Button */}
            <div>
              <button className="bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs">
                {activeTab.buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
