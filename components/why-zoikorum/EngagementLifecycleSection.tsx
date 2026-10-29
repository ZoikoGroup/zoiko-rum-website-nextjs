"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface LifecycleStage {
  step: string;
  num: number;
  title: string;
  label: string;
  description: string;
  contextTag: string;
  linkText: string;
  href: string;
  imageAlt: string;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: "01",
    num: 1,
    title: "Find suitable expertise",
    label: "Discover",
    description:
      "Discovery stays first-class — search, profiles and the context that made the match relevant.",
    contextTag: "Context carried forward · Why this professional was relevant",
    linkText: "Find Professionals →",
    href: "#find-professionals",
    imageAlt: "Professional searching and reviewing expert profiles on laptop",
  },
  {
    step: "02",
    num: 2,
    title: "Verify trust & credentials",
    label: "Trust",
    description:
      "Inspect identity, license validations, organizational affiliations, and verified history before initiating.",
    contextTag: "Context carried forward · Verified background and credentials",
    linkText: "View Trust Framework →",
    href: "/trust-framework",
    imageAlt: "Trust verification interface showing security credentials",
  },
  {
    step: "03",
    num: 3,
    title: "Structure explicit scope",
    label: "Scope",
    description:
      "Define deliverables, milestones, acceptance criteria, and explicit boundaries before work begins.",
    contextTag: "Context carried forward · Governed milestone definitions",
    linkText: "Explore Scope Standards →",
    href: "#scope-standards",
    imageAlt: "Team defining engagement scope and milestone deliverables",
  },
  {
    step: "04",
    num: 4,
    title: "Authorize & approve",
    label: "Approve",
    description:
      "Formalize terms, organizational authorizations, and sign-offs in a durable, traceable workflow.",
    contextTag: "Context carried forward · Authoritative approval signatures",
    linkText: "Governance Approvals →",
    href: "#approvals",
    imageAlt: "Executive signing off on governed engagement approvals",
  },
  {
    step: "05",
    num: 5,
    title: "Fund & manage hold",
    label: "Fund & release",
    description:
      "Secure payments in supported hold workflows synchronized with milestone approvals.",
    contextTag: "Context carried forward · Protected funding state",
    linkText: "Payment Protections →",
    href: "#payment-protections",
    imageAlt: "Financial ledger confirming payment hold state",
  },
  {
    step: "06",
    num: 6,
    title: "Deliver & evaluate",
    label: "Deliver & accept",
    description:
      "Submit completed work against agreed criteria, trigger reviews, and record explicit acceptances.",
    contextTag: "Context carried forward · Evidence and delivery records",
    linkText: "Delivery Workflows →",
    href: "#delivery-workflows",
    imageAlt: "Engineers reviewing delivered work for final acceptance",
  },
  {
    step: "07",
    num: 7,
    title: "Durable engagement record",
    label: "Record",
    description:
      "Archive the complete, immutable history of agreements, approvals, payouts, and reviews.",
    contextTag: "Context carried forward · Complete authoritative case record",
    linkText: "Audit Records →",
    href: "#audit-records",
    imageAlt: "Durable digital audit ledger recording full project record",
  },
];

export default function EngagementLifecycleSection() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const currentStage = LIFECYCLE_STAGES[activeStepIndex];

  return (
    <section
      id="engagement-lifecycle"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FROM DISCOVERY TO GOVERNED ENGAGEMENT
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              The lifecycle stays <br />
              <span className="text-[#0E5A44]">connected end to end.</span>
            </h2>
          </div>

          <Link
            href="/how-it-works"
            className="inline-flex items-center justify-center rounded-xl bg-[#0F151B] px-6 py-3 text-xs font-bold text-white hover:bg-[#1C2530] transition-colors shadow-xs"
          >
            How ZoikoRum Works
          </Link>
        </div>

        {/* Stepper Timeline Navigation Bar */}
        <div className="relative w-full py-4 overflow-x-auto no-scrollbar">
          {/* Background Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1.5px] bg-black/10 -translate-y-1/2 z-0 hidden md:block" />

          <div className="relative z-10 flex items-center justify-between min-w-[700px] md:min-w-full px-2">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const isActive = activeStepIndex === idx;

              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className="flex flex-col items-center gap-2 group cursor-pointer focus:outline-hidden"
                >
                  {/* Step Circle */}
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                      isActive
                        ? "bg-[#0E5A44] text-white ring-4 ring-[#0E5A44]/20 shadow-sm"
                        : "bg-white border border-black/20 text-[#6B7280] group-hover:border-[#0E5A44] group-hover:text-[#0E5A44]"
                    }`}
                  >
                    {stage.step}
                  </div>

                  {/* Step Title Label */}
                  <span
                    className={`text-xs font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "font-bold text-[#111827]"
                        : "text-[#6B7280] group-hover:text-[#111827]"
                    }`}
                  >
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Stage Detail Card */}
        <div className="bg-white rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Media Box */}
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] bg-gray-100">
            <Image
              src="/images/why/11.png"
              alt={currentStage.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Right Content Pane */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="flex flex-col items-start gap-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                — STAGE {currentStage.num} OF {LIFECYCLE_STAGES.length}
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                {currentStage.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed">
                {currentStage.description}
              </p>

              {/* Context Tag Banner */}
              <div className="w-full bg-[#E1EDE8] rounded-2xl p-3.5 border border-[#0E5A44]/10 text-[#0E5A44] text-xs font-mono font-medium">
                {currentStage.contextTag}
              </div>
            </div>

            <Link
              href={currentStage.href}
              className="text-xs sm:text-sm font-mono font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors inline-flex items-center gap-1 self-start"
            >
              {currentStage.linkText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
