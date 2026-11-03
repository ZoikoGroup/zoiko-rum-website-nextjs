"use client";

import React from "react";
import Image from "next/image";

interface AnatomyRow {
  label: string;
  value: string;
}

const ANATOMY_ROWS: AnatomyRow[] = [
  {
    label: "SUBJECT",
    value: "[Person, firm, engagement or organization — where safe]",
  },
  {
    label: "REQUIREMENT",
    value: "[Human-readable, source-defined label]",
  },
  {
    label: "SCOPE",
    value: "[Service · engagement · jurisdiction · organization qualifiers]",
  },
  {
    label: "SOURCE",
    value: "[Authoritative domain or source class]",
  },
  {
    label: "CURRENTNESS",
    value: '[As-of / version / validity — never a false "current"]',
  },
  {
    label: "AUTHORITY",
    value: "[Responsible role or process, where publishable]",
  },
  {
    label: "EVIDENCE",
    value: "[Permissioned reference to the authoritative record]",
  },
];

export default function AnatomyOfGovernedDecisionSection() {
  return (
    <section
      id="anatomy-of-governed-decision"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Dark Card: Anatomy Table */}
        <div className="lg:col-span-6 bg-[#11161D] rounded-[32px] p-6 sm:p-8 md:p-10 border border-white/10 shadow-[0_8px_30px_#00000033] flex flex-col justify-between gap-8">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <h3 className="text-base sm:text-lg font-bold text-white font-sans tracking-tight">
              Anatomy of a governed decision
            </h3>
            <span className="font-mono text-[10px] font-bold text-[#34D1BF] tracking-widest uppercase bg-[#133A3C] border border-[#34D1BF]/30 px-3 py-1 rounded-full shrink-0">
              ABSTRACT EXAMPLE
            </span>
          </div>

          {/* Key-Value Pair Rows */}
          <div className="flex flex-col divide-y divide-white/10">
            {ANATOMY_ROWS.map((row) => (
              <div
                key={row.label}
                className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <span className="font-mono font-bold text-[#34D1BF] uppercase tracking-widest shrink-0 sm:w-36">
                  {row.label}
                </span>
                <span className="font-mono text-gray-300 font-normal leading-relaxed text-left sm:text-right grow">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card: Feature Photo Container */}
        <div className="lg:col-span-6 relative min-h-[400px] lg:min-h-full rounded-[32px] overflow-hidden bg-gray-900 border border-black/10 shadow-[0_4px_20px_#0000001A]">
          <Image
            src="/images/gov/9.png"
            alt="Compliance analyst reviewing governed decision parameters on documentation"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
