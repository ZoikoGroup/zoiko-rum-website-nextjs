"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

interface AudienceTab {
  id: "buyers" | "professionals" | "enterprise";
  label: string;
  statement: string;
  bullets: string[];
  ctaText: string;
  ctaHref: string;
  imageAlt: string;
  imageBadge: string;
}

const AUDIENCE_TABS: AudienceTab[] = [
  {
    id: "buyers",
    label: "Buyers",
    statement:
      "Find the expertise you need, then carry the engagement forward with clearer trust, scope, approvals, payment state and records.",
    bullets: [
      "Compare professionals with interpretable trust evidence",
      "Keep scope and milestones connected to the engagement",
      "See payment state alongside work state, where supported",
    ],
    ctaText: "Find Professionals",
    ctaHref: "#find-professionals",
    imageAlt:
      "Buyer reviewing expert profiles and engagement milestones on laptop",
    imageBadge: "For buyers",
  },
  {
    id: "professionals",
    label: "Professionals & firms",
    statement:
      "Present verifiable background signals, establish explicit scope boundaries, and receive timely approvals on completed milestones.",
    bullets: [
      "Showcase credentials and licensing with clear contextual meaning",
      "Structure milestones and scope before initiating work",
      "Gain clear acceptance tracking synchronized with payment releases",
    ],
    ctaText: "Join as Professional",
    ctaHref: "#join-professional",
    imageAlt: "Professional managing scope and project deliverables",
    imageBadge: "For professionals & firms",
  },
  {
    id: "enterprise",
    label: "Enterprise teams",
    statement:
      "Maintain organizational oversight and audit controls while maintaining strict reporter privacy and evidence access boundaries.",
    bullets: [
      "View high-level program context summaries where configured",
      "Keep reporter identity and restricted evidence protected by default",
      "Track authoritative case states across all internal teams",
    ],
    ctaText: "Enterprise Controls",
    ctaHref: "#enterprise-controls",
    imageAlt: "Enterprise team evaluating program compliance and audit trails",
    imageBadge: "For enterprise teams",
  },
];

export default function ValueByAudienceSection() {
  const [activeTabId, setActiveTabId] = useState<
    "buyers" | "professionals" | "enterprise"
  >("buyers");

  const activeTab =
    AUDIENCE_TABS.find((tab) => tab.id === activeTabId) || AUDIENCE_TABS[0];

  return (
    <section
      id="value-by-audience"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              VALUE BY AUDIENCE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Built for both sides{" "}
            <span className="text-[#0E5A44]">— and the</span> <br />
            <span className="text-[#0E5A44]">organizations behind them.</span>
          </h2>
        </div>

        {/* Master Audience Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Interactive Controls & Statement */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            {/* Segmented Pill Selector */}
            <div className="p-1 rounded-2xl bg-[#EBE8E0] inline-flex border border-black/5 max-w-full overflow-x-auto no-scrollbar">
              {AUDIENCE_TABS.map((tab) => {
                const isActive = activeTabId === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-white text-[#111827] font-bold shadow-2xs"
                        : "text-[#6B7280] hover:text-[#111827]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Audience Statement */}
            <p className="text-sm sm:text-base text-[#111827] font-medium leading-relaxed max-w-xl">
              {activeTab.statement}
            </p>

            {/* Checklist Box */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] w-full flex flex-col gap-3">
              {activeTab.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#4B5563] font-normal leading-normal">
                    {bullet}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Link */}
            <Link
              href={activeTab.ctaHref}
              className="inline-flex items-center justify-center rounded-xl bg-[#0F151B] px-6 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#1C2530] transition-colors shadow-xs"
            >
              {activeTab.ctaText}
            </Link>
          </div>

          {/* Right Column: Dynamic Audience Image Card */}
          <div className="lg:col-span-6 relative w-full aspect-[4/3] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
            <Image
              src="/images/why/13.png"
              alt={activeTab.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-all duration-300"
              priority
            />

            {/* Image Overlay Label Badge */}
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-black/10 text-xs font-bold text-[#111827] shadow-sm">
              {activeTab.imageBadge}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
