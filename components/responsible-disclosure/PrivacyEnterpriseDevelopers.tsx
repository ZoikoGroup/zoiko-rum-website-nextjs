"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface HandlingRow {
  label: string;
  description: string;
  linkText: string;
  href: string;
}

const HANDLING_ROWS: HandlingRow[] = [
  {
    label: "Reporter data",
    description: "Minimized; internal triage notes stay security-restricted.",
    linkText: "Privacy Center →",
    href: "#privacy",
  },
  {
    label: "Evidence retention",
    description: "Per the approved data-handling policy.",
    linkText: "Data Protection →",
    href: "/data-protection",
  },
  {
    label: "Enterprise diligence",
    description: "Security posture and evidence routes.",
    linkText: "Security Overview →",
    href: "/security/overview",
  },
  {
    label: "Developers / API",
    description: "Integration security in developer documentation.",
    linkText: "Developer Overview →",
    href: "/developers/overview",
  },
  {
    label: "Live outages",
    description:
      "Not a vulnerability channel — current status lives elsewhere.",
    linkText: "Service Status →",
    href: "/status",
  },
] as const;

export default function PrivacyEnterpriseDevelopers() {
  return (
    <section
      id="privacy"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              PRIVACY, ENTERPRISE &amp; DEVELOPERS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Your report is handled <span className="text-[#0E5A44]">on</span>{" "}
            <br />
            <span className="text-[#0E5A44]">a need-to-know basis.</span>
          </h2>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Data Handling Table/List */}
          <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10">
            {HANDLING_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 max-w-md">
                  <h3 className="text-sm font-bold text-[#111827] min-w-[140px] shrink-0">
                    {row.label}
                  </h3>
                  <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                    {row.description}
                  </p>
                </div>

                <Link
                  href={row.href}
                  className="text-xs font-mono font-semibold text-[#0E5A44] hover:text-[#0A4634] transition-colors shrink-0 self-start sm:self-center"
                >
                  {row.linkText}
                </Link>
              </div>
            ))}
          </div>

          {/* Right Column: Context Image with Floating "AI BOUNDARY" Callout */}
          <div className="lg:col-span-5 relative min-h-[460px] lg:min-h-[500px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 flex flex-col justify-end p-6 sm:p-8">
            <Image
              src="/images/res/11.png"
              alt="Modern architectural structure representing platform security posture and enterprise boundaries"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />

            {/* Ambient Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Floating Callout Card */}
            <div className="relative z-10 bg-white/95 rounded-[24px] p-5 border border-black/10 shadow-md backdrop-blur-xs flex flex-col gap-1.5">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                AI BOUNDARY
              </span>
              <p className="text-xs text-[#374151] leading-relaxed font-normal">
                AI may help structure a report — it never triages severity,
                grants scope or replies on the security team&apos;s behalf.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
