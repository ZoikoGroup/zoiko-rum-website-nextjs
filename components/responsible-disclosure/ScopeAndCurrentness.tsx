"use client";

import React from "react";
import Image from "next/image";

interface ScopeRow {
  label: string;
  description: string;
  badgeText: string;
  badgeStyle: "green" | "gray" | "red";
}

const SCOPE_ROWS: ScopeRow[] = [
  {
    label: "In-scope assets",
    description:
      "Exact approved domains, apps, APIs and environments — no broadened wildcards.",
    badgeText: "[Per policy v[n]]",
    badgeStyle: "green",
  },
  {
    label: "Out-of-scope assets",
    description: "Only the exclusions the policy states.",
    badgeText: "[Per policy]",
    badgeStyle: "gray",
  },
  {
    label: "Third-party services",
    description: "Vendor systems are never invited for testing.",
    badgeText: "Ownership boundary",
    badgeStyle: "gray",
  },
  {
    label: "Customer-owned environments",
    description:
      "Separate from ZoikoRum scope — no authorization without the owner's policy.",
    badgeText: "Not covered",
    badgeStyle: "gray",
  },
  {
    label: "Pre-production / sandbox",
    description:
      "Shown only if the policy covers them; not assumed safe to test.",
    badgeText: "[If approved]",
    badgeStyle: "gray",
  },
  {
    label: "Unknown asset",
    description: "Ask through the approved route.",
    badgeText: "Unknown ≠ authorized",
    badgeStyle: "red",
  },
];

export default function ScopeAndCurrentness() {
  return (
    <section
      id="scope"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SCOPE &amp; CURRENTNESS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Check the current <br />
              scope <span className="text-[#0E5A44]">before you test.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Only assets and conditions stated by the current approved policy are
            covered. A ZoikoRum-related asset is not automatically authorized
            for testing.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Scope Breakdown Table/List */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden divide-y divide-black/10">
            {SCOPE_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FCFBF9] transition-colors"
              >
                <div className="flex flex-col gap-1 max-w-md">
                  <h3 className="text-sm font-bold text-[#111827]">
                    {row.label}
                  </h3>
                  <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                    {row.description}
                  </p>
                </div>

                <div className="shrink-0 self-start sm:self-center">
                  {row.badgeStyle === "green" && (
                    <span className="inline-block rounded-full bg-[#E1EDE8] px-3 py-1 font-mono text-[10.5px] font-bold text-[#0E5A44] border border-black/5">
                      {row.badgeText}
                    </span>
                  )}
                  {row.badgeStyle === "gray" && (
                    <span className="inline-block rounded-full bg-[#F3F4F6] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#4B5563] border border-black/10">
                      {row.badgeText}
                    </span>
                  )}
                  {row.badgeStyle === "red" && (
                    <span className="inline-block rounded-full bg-[#FDE8E8] px-3 py-1 font-mono text-[10.5px] font-bold text-[#9B1C1C] border border-black/5">
                      {row.badgeText}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Context Image & Floating "STALE SCOPE" Callout */}
          <div className="lg:col-span-5 relative min-h-[460px] lg:min-h-[520px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100 flex flex-col justify-end p-6 sm:p-8">
            <Image
              src="/images/res/5.png"
              alt="Security research team evaluating target scopes"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />

            {/* Soft Ambient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Floating Callout Card */}
            <div className="relative z-10 bg-white/95 rounded-[24px] p-5 border border-black/10 shadow-md backdrop-blur-xs flex flex-col gap-1.5">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                STALE SCOPE
              </span>
              <p className="text-xs text-[#374151] leading-relaxed font-normal">
                If the scope list is superseded, it can never silently remain
                &ldquo;current&rdquo; — the channel card shows it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
