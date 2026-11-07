"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface StatusTab {
  id: string;
  label: string;
  description: string;
}

const statusTabs: StatusTab[] = [
  {
    id: "current",
    label: "Current",
    description: "The approved active statement for this scope and locale.",
  },
  {
    id: "scheduled",
    label: "Scheduled",
    description: "Scheduled update approved and pending effective release date.",
  },
  {
    id: "superseded",
    label: "Superseded",
    description: "Prior version archived and replaced by the current operative statement.",
  },
  {
    id: "corrected",
    label: "Corrected",
    description: "Clerical or terminology correction applied under legal authority.",
  },
  {
    id: "withdrawn",
    label: "Withdrawn",
    description: "Policy notice withdrawn from active publication scope.",
  },
  {
    id: "potentially-stale",
    label: "Potentially stale",
    description: "Periodic review cycle reached; re-verification in progress.",
  },
  {
    id: "source-unavailable",
    label: "Source-unavailable",
    description: "External registry reference temporarily unreachable.",
  },
  {
    id: "restricted",
    label: "Restricted",
    description: "Applies only to designated jurisdictions or service categories.",
  },
  {
    id: "draft",
    label: "Draft",
    description: "Internal working draft pending Counsel review.",
  },
];

export default function DisclaimerCurrentness() {
  const [activeTabId, setActiveTabId] = useState("current");
  const activeTab = statusTabs.find((t) => t.id === activeTabId) || statusTabs[0];

  return (
    <section
      id="currentness"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Content & Status Tabs (7 cols) */}
        <div className="col-span-7 flex flex-col items-start justify-center">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono mb-2">
            — CURRENTNESS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12] mb-6">
            Current approved text —{" "}
            <span className="text-[#0B6657]">never a guess.</span>
          </h2>

          {/* Status Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {statusTabs.map((tab) => {
              const isActive = activeTabId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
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

          {/* Current Dynamic Box */}
          <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-4 sm:p-4.5 flex items-start gap-3 shadow-xs mb-3 max-w-2xl">
            <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-[13px] text-[#0D1C27] leading-relaxed">
              <span className="font-bold text-[#0B6657] mr-1.5">{activeTab.label}:</span>
              {activeTab.description}
            </p>
          </div>

          {/* No Legal Effect By Design Notice Box */}
          <div className="w-full bg-[#FBF0DE] border border-[#F1DCB6] rounded-xl p-3.5 sm:p-4 max-w-2xl">
            <p className="text-xs text-[#7A4B0E] leading-relaxed">
              <span className="font-bold mr-1.5">No legal effect by design:</span>
              This page doesn&apos;t create liability allocation, waivers, indemnities, remedies, governing law or professional duties — these come from the applicable terms and law.
            </p>
          </div>
        </div>

        {/* Right Column: Visual with pd13.png (5 cols) */}
        <div className="col-span-5 relative flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-lg aspect-[440/320] bg-gray-100">
            <Image
              src="/images/Professional-Disclaimer/pd13.png"
              alt="Professional reading verified legal statement"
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
            — CURRENTNESS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Current approved text —{" "}
            <span className="text-[#0B6657]">never a guess.</span>
          </h2>
        </div>

        {/* Status Pills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {statusTabs.map((tab) => {
            const isActive = activeTabId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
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

        {/* Current Dynamic Box */}
        <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-2xl p-4 flex flex-col gap-1 shadow-xs mb-3">
          <Check className="w-3.5 h-3.5 text-[#0B6657] mb-1" />
          <div className="text-xs font-bold text-[#0D1C27]">
            {activeTab.label}
          </div>
          <p className="text-[11px] text-[#5A6A78] leading-relaxed">
            {activeTab.description}
          </p>
        </div>

        {/* No Legal Effect Notice */}
        <div className="w-full bg-[#FBF0DE] border border-[#F1DCB6] rounded-2xl p-3.5 mb-5 shadow-2xs">
          <p className="text-[11px] text-[#7A4B0E] leading-relaxed">
            <span className="font-bold mr-1">No legal effect by design:</span>
            This page doesn&apos;t create liability allocation, waivers, indemnities, remedies, governing law or professional duties — these come from the applicable terms and law.
          </p>
        </div>

        {/* Mobile Image: pd32.png at bottom */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/220] bg-gray-100">
          <Image
            src="/images/Professional-Disclaimer/pd32.png"
            alt="Person working at coffee shop desk"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
