"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface VersionTab {
  id: string;
  label: string;
  description: string;
}

const versionTabs: VersionTab[] = [
  {
    id: "registry-current",
    label: "Registry current",
    description: "The inventory renders with its currentness metadata.",
  },
  {
    id: "registry-unavailable",
    label: "Registry unavailable",
    description: "The live registry endpoint is temporarily inaccessible.",
  },
  {
    id: "consent-service-unavailable",
    label: "Consent service unavailable",
    description: "Consent service choices cannot be fetched dynamically.",
  },
  {
    id: "registry-mismatch",
    label: "Registry mismatch",
    description: "Discrepancy detected between client and remote policy versions.",
  },
  {
    id: "token-conflict",
    label: "Rules conflict",
    description: "Policy interpretation rules conflict with jurisdiction directives.",
  },
  {
    id: "vendor-source-unavailable",
    label: "Vendor source unavailable",
    description: "External vendor metadata registry is unreachable.",
  },
  {
    id: "archived",
    label: "Archived",
    description: "Historic versions are preserved in the archive record.",
  },
];

export default function CookieVersions() {
  const [activeTab, setActiveTab] = useState("registry-current");
  const currentTab = versionTabs.find((t) => t.id === activeTab) || versionTabs[0];

  return (
    <section id="versions" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Interactive State Selector & Content (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center">
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono mb-2">
            — CURRENTNESS &amp; VERSIONS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12] mb-6">
            An honest &ldquo;unavailable&rdquo;{" "}
            <span className="text-[#0B6657]">beats an optimistic guess.</span>
          </h2>

          {/* Interactive State Pills Row */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {versionTabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[#0D1C27] text-white shadow-xs"
                      : "bg-white border border-gray-200/80 text-[#5A6A78] hover:text-[#0D1C27] hover:border-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Current Dynamic State Box */}
          <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-4 sm:p-5 flex items-start gap-3 shadow-xs mb-3 max-w-2xl">
            <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-[13px] text-[#0D1C27] leading-relaxed">
              <span className="font-bold text-[#0B6657] mr-1.5">{currentTab.label}:</span>
              {currentTab.description}
            </p>
          </div>

          {/* Archive Notice Callout Box */}
          <div className="w-full bg-[#FBF0DE] border border-[#F1DCB6] rounded-xl p-3.5 sm:p-4 max-w-2xl">
            <p className="text-xs text-[#7A4B0E] leading-relaxed">
              <span className="font-bold mr-1.5">Archive:</span>
              Prior versions are labeled &ldquo;Superseded version — not current,&rdquo; and link back here.
            </p>
          </div>
        </div>

        {/* Right Column: cp10.png Image (5 cols) */}
        <div className="lg:col-span-5 relative flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-md aspect-[414/320]">
            <Image
              src="/images/Cookie-Policy/cp10.png"
              alt="Person working at desk reviewing archive records"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-5">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — CURRENTNESS &amp; VERSIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            An honest &ldquo;unavailable&rdquo;{" "}
            <span className="text-[#0B6657]">beats an optimistic guess.</span>
          </h2>
        </div>

        {/* State Buttons */}
        <div className="flex flex-wrap gap-2 mb-5">
          {versionTabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[#0D1C27] text-white shadow-xs"
                    : "bg-white border border-gray-200/90 text-[#5A6A78]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Callout Box 1: Current status */}
        <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-2xl p-4 flex flex-col gap-1 shadow-xs mb-3">
          <Check className="w-3.5 h-3.5 text-[#0B6657] mb-1" />
          <div className="text-xs font-bold text-[#0D1C27]">
            Current
          </div>
          <p className="text-[11px] text-[#5A6A78] leading-relaxed">
            The inventory renders with its currentness metadata.
          </p>
        </div>

        {/* Callout Box 2: Archive notice */}
        <div className="w-full bg-[#FBF0DE] border border-[#F1DCB6] rounded-2xl p-3.5 mb-5">
          <p className="text-[11px] text-[#7A4B0E] leading-relaxed">
            <span className="font-bold mr-1">Archive:</span>
            Prior versions are labeled &ldquo;Superseded version — not current,&rdquo; and link back here.
          </p>
        </div>

        {/* Mobile Image: cp26.png at bottom */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/240]">
          <Image
            src="/images/Cookie-Policy/cp26.png"
            alt="Person working at desk"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
