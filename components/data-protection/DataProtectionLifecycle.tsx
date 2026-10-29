"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface LifecycleTab {
  id: string;
  label: string;
  dataContext: string;
  purpose: string;
  visibility: string;
  lifecycleState: string;
  ownerSource: string;
  evidenceCurrentness: string;
  doesNotMean: string;
}

interface PrincipleCard {
  step: string;
  title: string;
  description: string;
  subtext: string;
}

const TABS: LifecycleTab[] = [
  {
    id: "marketplace-profile",
    label: "Marketplace profile",
    dataContext: "PUBLIC PROFILE FIELDS",
    purpose: "DISCOVERY AND EVALUATION BY BUYERS",
    visibility: "PUBLIC",
    lifecycleState: "CURRENT",
    ownerSource: "MARKETPLACE / PROFILE",
    evidenceCurrentness: "PROJECTION UPDATED [TIMESTAMP]",
    doesNotMean: "That every profile fact is verified.",
  },
  {
    id: "verification-evidence",
    label: "Verification evidence",
    dataContext: "VERIFICATION SIGNALS & CHECKS",
    purpose: "EXPLAINABLE TRUST & CREDENTIAL SCOPE",
    visibility: "PUBLIC / CONTEXTUAL",
    lifecycleState: "VERIFIED",
    ownerSource: "TRUST FRAMEWORK / REGISTRY",
    evidenceCurrentness: "CHECKED [DATE]",
    doesNotMean: "A commercial outcome or quality guarantee.",
  },
  {
    id: "engagement-records",
    label: "Engagement records",
    dataContext: "SOW, MILESTONES & DELIVERABLES",
    purpose: "GOVERNED WORKFLOW & APPROVALS",
    visibility: "RESTRICTED TO PARTICIPANTS",
    lifecycleState: "ACTIVE / ARCHIVED",
    ownerSource: "ENGAGEMENT SYSTEM",
    evidenceCurrentness: "AUDIT STAMPED",
    doesNotMean: "Public access to private client documents.",
  },
  {
    id: "payment-data",
    label: "Payment data",
    dataContext: "BILLING & TRANSACTION STATE",
    purpose: "PROTECTED PAYMENTS & SETTLEMENT",
    visibility: "RESTRICTED / FINANCIAL ROLE",
    lifecycleState: "PROTECTED",
    ownerSource: "PAYMENTS SYSTEM",
    evidenceCurrentness: "SETTLED [TIMESTAMP]",
    doesNotMean: "Direct storage of full credit card or bank credentials.",
  },
  {
    id: "storage",
    label: "Storage",
    dataContext: "RETENTION & ARCHIVE POLICY",
    purpose: "COMPLIANCE & LEGAL OBLIGATIONS",
    visibility: "INTERNAL / ENCRYPTED",
    lifecycleState: "RETAINED",
    ownerSource: "GOVERNANCE ENGINE",
    evidenceCurrentness: "POLICY APPLIED",
    doesNotMean: "Indefinite storage without legal basis.",
  },
] as const;

const PRINCIPLES: PrincipleCard[] = [
  {
    step: "01",
    title: "Purpose limitation",
    description:
      "Collect and use data only for a defined product or business context.",
    subtext: 'No "just in case" fields.',
  },
  {
    step: "02",
    title: "Data minimization",
    description: "Ask for or expose only what the task and viewer need.",
    subtext: "References over duplicate sensitive data.",
  },
  {
    step: "03",
    title: "Role-aware access",
    description: "Different actors need different views of the same record.",
    subtext: "Server-side authorization — never client hiding.",
  },
  {
    step: "04",
    title: "Visibility separation",
    description: "Public marketplace data is distinct from restricted records.",
    subtext: "Private never bleeds into public.",
  },
  {
    step: "05",
    title: "Currentness",
    description: "Handling claims and projections can become stale.",
    subtext: "Version metadata and stale invalidation.",
  },
  {
    step: "06",
    title: "Source ownership",
    description: "The domain that creates truth stays authoritative.",
    subtext: "This page explains; it doesn't rewrite.",
  },
  {
    step: "07",
    title: "Traceability",
    description: "Material data events stay explainable where implemented.",
    subtext: "Safe refs + Records/Audit handoff.",
  },
  {
    step: "08",
    title: "Specialist rights",
    description: "A technical explanation isn't a legal notice.",
    subtext: "Privacy Center owns rights and bases.",
  },
] as const;

export default function DataProtectionLifecycle() {
  const [activeTabId, setActiveTabId] = useState<string>("marketplace-profile");

  const activeTab = TABS.find((tab) => tab.id === activeTabId) || TABS[0];

  return (
    <section
      id="data-protection-lifecycle"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        {/* Top Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SECURITY & PRIVACY · DATA PROTECTION
              </span>
            </div>

            <h1 className="text-4xl sm:text-[52px] lg:text-[56px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              See how data is <br />
              handled — <span className="text-[#0E5A44]">from</span> <br />
              <span className="text-[#0E5A44]">
                collection to deletion
              </span>{" "}
              <br />
              <span className="text-[#0E5A44]">or retention.</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal max-w-lg mb-8">
              ZoikoRum makes data handling understandable across marketplace
              profiles, professional verification, engagements, payments,
              support and records. Every visible claim is tied to scope, source
              ownership and currentness instead of generic privacy language.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="/data-lifecycle"
                className="inline-flex items-center justify-center bg-[#0E5A44] hover:bg-[#0A4634] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
              >
                Explore the data lifecycle →
              </Link>

              <Link
                href="/privacy-center"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] border border-black/10 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
              >
                Privacy Center
              </Link>
            </div>
          </div>

          {/* Right Hero Column: Images + Interactive Tabbed Card */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* 2 Side-by-Side Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative w-full aspect-[3/3] rounded-[24px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
                <Image
                  src="/images/data/1.png"
                  alt="User working on laptop in open air environment"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="relative w-full aspect-[3/3] rounded-[24px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
                <Image
                  src="/images/data/2.png"
                  alt="Overhead view of laptop data entry and tablet"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Interactive Data Context Card */}
            <div className="bg-white rounded-[28px] border border-black/10 p-5 sm:p-6 shadow-[0_4px_12px_#0000001A] flex flex-col gap-5">
              {/* Horizontal Scrollable Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-black/10">
                {TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`text-[11px] font-mono font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#F6F4EF] text-[#111827] border border-black/10"
                          : "text-[#6B7280] hover:text-[#111827]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Detail Grid */}
              <div className="grid grid-cols-3 gap-4 font-mono text-[10px]">
                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase">DATA CONTEXT</span>
                  <span className="text-[#111827] font-bold">
                    {activeTab.dataContext}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase">PURPOSE</span>
                  <span className="text-[#111827] font-bold">
                    {activeTab.purpose}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase">VISIBILITY</span>
                  <span className="text-[#111827] font-bold">
                    {activeTab.visibility}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase">
                    LIFECYCLE STATE
                  </span>
                  <span className="inline-self-start font-bold px-2 py-0.5 rounded-md bg-[#E1EDE8] text-[#0E5A44] border border-black/5">
                    {activeTab.lifecycleState}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase">
                    OWNER / SOURCE
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeTab.ownerSource}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[#9CA3AF] uppercase">
                    EVIDENCE / CURRENTNESS
                  </span>
                  <span className="text-[#111827] font-bold">
                    {activeTab.evidenceCurrentness}
                  </span>
                </div>
              </div>

              {/* Card Footer Boundary */}
              <div className="pt-3 border-t border-black/10">
                <p className="text-[11px] font-mono text-[#6B7280]">
                  <strong className="text-[#111827]">Does not mean:</strong>{" "}
                  {activeTab.doesNotMean}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Data Protection at a Glance Grid */}
        <div className="flex flex-col gap-10">
          {/* Subheader */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  DATA PROTECTION AT A GLANCE
                </span>
              </div>

              <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
                Data protection <br />
                works best <span className="text-[#0E5A44]">when the</span>{" "}
                <br />
                <span className="text-[#0E5A44]">lifecycle stays visible.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
              Collection, access, protection, sharing, retention and deletion
              answer different questions. Each stage is explained with its
              source, scope and visibility — never one badge.
            </p>
          </div>

          {/* 8 Principles Grid (4 Columns x 2 Rows) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {PRINCIPLES.map((card) => (
              <div
                key={card.step}
                className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-mono font-bold text-[#0E5A44]">
                    {card.step}
                  </span>
                  <h3 className="text-base font-bold text-[#111827]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <p className="text-[10.5px] font-mono text-[#6B7280]">
                    {card.subtext}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
