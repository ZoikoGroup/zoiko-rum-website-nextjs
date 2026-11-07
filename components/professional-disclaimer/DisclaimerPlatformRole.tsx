"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface FeatureRow {
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
  badge?: string;
  isHighlight?: boolean;
}

const rows: FeatureRow[] = [
  {
    title: "Discovery / marketplace",
    description: "Connects buyers with professional-services providers where available.",
    linkText: "Marketplace",
    linkHref: "/browse-services",
  },
  {
    title: "Verification / trust",
    description: "Shows defined checks and state where supported — no guarantee.",
    linkText: "Professional Verification",
    linkHref: "/verification",
  },
  {
    title: "Proposals / contracts",
    description: "Structured proposals, scope, approvals, agreements and records.",
    linkText: "Contracts & Controls",
    linkHref: "/contracts-and-controls",
  },
  {
    title: "Governance / approvals",
    description: "Governed engagement controls and authority workflows.",
    linkText: "Governance",
    linkHref: "/governance-model",
  },
  {
    title: "Payment workflow",
    description: "Payment and protection workflows where available.",
    linkText: "Payment Protection",
    linkHref: "/escrow-protection",
  },
  {
    title: "Records / evidence",
    description: "Engagement records and permissioned evidence.",
    linkText: "Auditability",
    linkHref: "/auditability",
  },
  {
    title: "AI assistance",
    description: "May assist discovery, matching, summarization and drafting.",
    linkText: "AI Transparency",
    linkHref: "/technology",
  },
  {
    title: "The professional service itself",
    description: "Not provided by ZoikoRum — delivered by the selected professional or firm.",
    badge: "Not provided",
    isHighlight: true,
  },
];

export default function DisclaimerPlatformRole() {
  return (
    <section
      id="platform-role"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — WHAT ZOIKORUM PROVIDES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Infrastructure for the engagement —{" "}
            <span className="text-[#0B6657]">not the service itself.</span>
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Feature Comparison Table (7 cols) */}
          <div className="col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
            <div className="divide-y divide-gray-100">
              {rows.map((row, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-colors ${
                    row.isHighlight
                      ? "bg-[#0D1C27] text-white"
                      : "hover:bg-gray-50/60"
                  }`}
                >
                  {/* Left: Title */}
                  <div className="w-[35%] shrink-0">
                    <span
                      className={`text-xs sm:text-[13px] font-bold ${
                        row.isHighlight ? "text-white" : "text-[#0D1C27]"
                      }`}
                    >
                      {row.title}
                    </span>
                  </div>

                  {/* Middle: Description */}
                  <div className="flex-1 pr-2">
                    <p
                      className={`text-[11px] sm:text-xs leading-relaxed ${
                        row.isHighlight ? "text-gray-300" : "text-[#5A6A78]"
                      }`}
                    >
                      {row.description}
                    </p>
                  </div>

                  {/* Right: Link or Badge */}
                  <div className="w-[22%] text-right shrink-0">
                    {row.linkText && row.linkHref && (
                      <Link
                        href={row.linkHref}
                        className="text-[11px] font-semibold text-[#0B6657] hover:underline whitespace-nowrap"
                      >
                        {row.linkText}
                      </Link>
                    )}
                    {row.badge && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-gray-600 bg-white/10 text-white/90">
                        {row.badge}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual with pd5.png (5 cols) */}
          <div className="col-span-5 relative flex items-center justify-center w-full">
            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg aspect-[420/380] bg-gray-100">
              <Image
                src="/images/Professional-Disclaimer/pd5.png"
                alt="Professional smiling with laptop"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — WHAT ZOIKORUM PROVIDES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Infrastructure for the engagement —{" "}
            <span className="text-[#0B6657]">not the service itself.</span>
          </h2>
        </div>

        {/* Stacked Mobile Table Card */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden divide-y divide-gray-100 mb-5">
          {rows.map((row, idx) => (
            <div
              key={idx}
              className={`p-4 flex flex-col gap-1.5 ${
                row.isHighlight ? "bg-[#0D1C27] text-white" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold ${
                    row.isHighlight ? "text-white" : "text-[#0D1C27]"
                  }`}
                >
                  {row.title}
                </span>
                {row.badge && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-medium border border-gray-600 bg-white/10 text-white/90">
                    {row.badge}
                  </span>
                )}
              </div>

              <p
                className={`text-[11px] leading-relaxed ${
                  row.isHighlight ? "text-gray-300" : "text-[#5A6A78]"
                }`}
              >
                {row.description}
              </p>

              {row.linkText && row.linkHref && (
                <div className="pt-0.5">
                  <Link
                    href={row.linkHref}
                    className="text-[11px] font-semibold text-[#0B6657] hover:underline"
                  >
                    {row.linkText}
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Image: pd24.png */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/200] bg-gray-100">
          <Image
            src="/images/Professional-Disclaimer/pd24.png"
            alt="Workplace setup"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
