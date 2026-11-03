"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface MetadataRow {
  label: string;
  value: string;
}

const OPERATOR_METADATA: MetadataRow[] = [
  {
    label: "NAME",
    value: "Zoiko Tech Inc.",
  },
  {
    label: "ROLE",
    value: "Operates Zoikorum™.",
  },
  {
    label: "GROUP CONTEXT",
    value: "A Zoiko Group company.",
  },
  {
    label: "TECHNOLOGY ROLE",
    value:
      "Provides the technology platform and associated marketplace infrastructure, per the approved About source.",
  },
  {
    label: "COPYRIGHT",
    value: "© 2026 Zoiko Tech Inc. All rights reserved.",
  },
];

export default function LegalOperatorSection() {
  return (
    <section
      id="legal-operator"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Master Card Container */}
        <div className="bg-[#0F151B] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_16px_#0000002A] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Image Container (100% filling) */}
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[480px] w-full bg-gray-900">
            <Image
              src="/images/corporate/7.png"
              alt="Technician examining technical equipment representing Zoiko Tech Inc. technology operations"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Right Column: Dark Governance Metadata Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 text-white">
            {/* Header Title Block */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase">
                LEGAL OPERATOR
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-tight">
                Zoiko Tech Inc. — Operator of Zoikorum™
              </h2>
            </div>

            {/* Metadata Table Rows */}
            <div className="flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
              {OPERATOR_METADATA.map((row, idx) => (
                <div
                  key={idx}
                  className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start"
                >
                  <span className="sm:col-span-4 font-mono text-[10px] font-bold tracking-widest text-gray-400 uppercase pt-0.5">
                    {row.label}
                  </span>
                  <span className="sm:col-span-8 text-xs sm:text-[13px] text-gray-200 font-normal leading-relaxed">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/legal"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#0F151B] text-xs font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                Legal &amp; Regulatory Notices
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-white border border-white/20 text-xs font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
