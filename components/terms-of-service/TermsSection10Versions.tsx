"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface VersionStatusTab {
  id: string;
  label: string;
  description: string;
}

const statusTabs: VersionStatusTab[] = [
  {
    id: "current",
    label: "Current",
    description: "A single authoritative current record per scope and locale.",
  },
  {
    id: "scheduled",
    label: "Scheduled",
    description: "A future version approved by Legal, published with an upcoming effective date.",
  },
  {
    id: "superseded",
    label: "Superseded",
    description: "A prior version preserved in the public archive for historical and audit reference.",
  },
  {
    id: "withdrawn",
    label: "Withdrawn / corrected",
    description: "A draft or release recalled by Legal due to error or superseded terms.",
  },
  {
    id: "source-unavailable",
    label: "Source unavailable",
    description: "The authoritative legal registry service is temporarily offline or inaccessible.",
  },
  {
    id: "registry-conflict",
    label: "Registry conflict",
    description: "Multiple active records detected; precedence falls to authenticated enterprise MSA.",
  },
  {
    id: "locale-unavailable",
    label: "Locale unavailable",
    description: "Specific jurisdiction schedule not published; default standard terms apply.",
  },
];

export default function TermsSection10Versions() {
  const [activeTab, setActiveTab] = useState("current");
  const activeStatus = statusTabs.find((t) => t.id === activeTab) || statusTabs[0];

  return (
    <div id="section-10" className="flex flex-col gap-5 sm:gap-6 pt-8 sm:pt-10 border-t border-gray-200/80">
      {/* Desktop Banner: tos11.png (hidden on mobile, visible on desktop) */}
      <div className="hidden lg:flex relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[962/150] min-h-[140px] items-center">
        <Image
          src="/images/Terms-of-Service/tos11.png"
          alt="Part 10 Versions, effective dates and archive banner background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center px-6 sm:px-10">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-1">
            PART 10
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Versions, effective dates &amp; archive
          </h2>
        </div>
      </div>

      {/* Mobile Banner: tos29.png (visible on mobile only, hidden on desktop) */}
      <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/150] min-h-[120px] items-center">
        <Image
          src="/images/Terms-of-Service/tos29.png"
          alt="Part 10 Versions, effective dates & archive banner mobile"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-5 py-4">
          <span className="text-[9px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-0.5">
            PART 10
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
            Versions, effective dates &amp; archive
          </h2>
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed">
        Currentness is a legal state. Drafts are never shown as current, and prior versions appear only if Legal approves a public archive.
      </p>

      {/* Interactive Status Pills Row */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 pb-1">
        {statusTabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                isActive
                  ? "bg-[#0D1C27] text-white shadow-sm"
                  : "bg-white border border-gray-200/80 text-[#5A6A78] hover:text-[#0D1C27] hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Status Detail Card */}
      <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-4 sm:p-5 flex items-start gap-3 shadow-xs">
        <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-[13px] text-[#0D1C27] leading-relaxed">
          <span className="font-bold text-[#0B6657] mr-2">{activeStatus.label}</span>
          {activeStatus.description}
        </p>
      </div>
    </div>
  );
}
