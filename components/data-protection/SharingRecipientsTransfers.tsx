"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SharingRow {
  title: string;
  description: string;
  linkText: string;
  href: string;
}

const SHARING_ROWS: SharingRow[] = [
  {
    title: "Recipients",
    description:
      "Category-level and source-backed — no invented vendor or subprocessor lists.",
    linkText: "Privacy Center →",
    href: "/privacy/center",
  },
  {
    title: "Purpose of sharing",
    description: "Tied to an approved operational purpose.",
    linkText: "Privacy Center →",
    href: "/privacy/center",
  },
  {
    title: "International transfers",
    description:
      "Mechanisms and scope come from the authoritative privacy/legal source.",
    linkText: "Legal notices →",
    href: "/legal/notices",
  },
  {
    title: "Organization data",
    description: "Enterprise-specific terms through the diligence route.",
    linkText: "Enterprise Access →",
    href: "/enterprise/access",
  },
] as const;

export default function SharingRecipientsTransfers() {
  return (
    <section
      id="sharing-recipients-transfers"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              SHARING, RECIPIENTS & TRANSFERS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Outside the immediate domain
            <span className="text-[#0E5A44]"> {" "}
              — only as the source defines.
            </span>
          </h2>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Structured Table Rows */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
            {SHARING_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 max-w-lg">
                  <h3 className="text-sm sm:text-base font-bold text-[#111827] shrink-0 w-40">
                    {row.title}
                  </h3>
                  <p className="text-xs sm:text-[12.5px] text-[#4B5563] leading-relaxed font-normal">
                    {row.description}
                  </p>
                </div>

                <Link
                  href={row.href}
                  className="text-xs font-mono font-semibold text-[#0E5A44] hover:text-[#0A4634] transition-colors shrink-0 self-start sm:self-auto"
                >
                  {row.linkText}
                </Link>
              </div>
            ))}
          </div>

          {/* Right Column: Image with Overlay Disclosure Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/3] sm:aspect-[1/1] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 group">
              {/* Image */}
              <Image
                src="/images/data/9.png"
                alt="Individual reviewing laptop in modern office space"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Bottom White Overlay Card ("NEVER CLAIMED") */}
              <div className="absolute bottom-4 left-4 right-4 z-10 bg-white/95 backdrop-blur-md rounded-[20px] p-5 border border-black/10 shadow-md">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase mb-1.5 block">
                  NEVER CLAIMED
                </span>
                <p className="text-xs sm:text-[12.5px] font-semibold text-[#111827] leading-relaxed">
                  &ldquo;We never share data&rdquo; — or any absolute statement
                  not supported by the authoritative source.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
