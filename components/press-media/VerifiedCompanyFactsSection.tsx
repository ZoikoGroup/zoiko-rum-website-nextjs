"use client";

import React, { useState } from "react";
import Image from "next/image";

interface FactItem {
  id: string;
  label: string;
  factText: string;
}

const VERIFIED_FACTS: FactItem[] = [
  {
    id: "what-zoikorum-is",
    label: "WHAT ZOIKORUM IS",
    factText: "A global marketplace for governed professional services.",
  },
  {
    id: "operator",
    label: "OPERATOR",
    factText: "Zoikorum™ is operated by Zoiko Tech Inc.",
  },
  {
    id: "group-relationship",
    label: "GROUP RELATIONSHIP",
    factText: "Zoiko Tech Inc. is a Zoiko Group company.",
  },
  {
    id: "us-headquarters",
    label: "US HEADQUARTERS",
    factText: "1401 21st Street, Suite R, Sacramento, CA 95811, USA.",
  },
  {
    id: "european-headquarters",
    label: "EUROPEAN HEADQUARTERS",
    factText:
      "167–169 Great Portland Street, 5th Floor, London W1W 5PF, United Kingdom.",
  },
  {
    id: "professional-services-boundary",
    label: "PROFESSIONAL-SERVICES BOUNDARY",
    factText:
      "Underlying services are delivered by independent professionals or firms, subject to applicable terms.",
  },
];

export default function VerifiedCompanyFactsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="verified-company-facts"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                VERIFIED COMPANY FACTS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Media-ready facts — <span className="text-[#0E5A44]">from</span>{" "}
              <br />
              <span className="text-[#0E5A44]">one controlled record.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Copy any fact exactly as published. Facts reuse the controlled
            Company registry rather than a separate biography that can drift.
          </p>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Verified Facts Table Box */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/10 shadow-[0_4px_16px_#0000001A] overflow-hidden flex flex-col justify-between">
            {/* Fact Items List */}
            <div className="flex flex-col divide-y divide-black/10">
              {VERIFIED_FACTS.map((fact) => (
                <div
                  key={fact.id}
                  className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center hover:bg-gray-50/60 transition-colors"
                >
                  {/* Label */}
                  <div className="sm:col-span-4 font-mono text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                    {fact.label}
                  </div>

                  {/* Fact Text */}
                  <div className="sm:col-span-6 text-xs sm:text-[13px] text-[#111827] font-medium leading-relaxed">
                    {fact.factText}
                  </div>

                  {/* Copy Button */}
                  <div className="sm:col-span-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy(fact.id, fact.factText)}
                      className="px-3.5 py-1.5 rounded-xl border border-black/15 bg-white hover:bg-gray-100 text-xs font-mono font-semibold text-[#111827] transition-all cursor-pointer shadow-2xs"
                    >
                      {copiedId === fact.id ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Table Footer Bar */}
            <div className="bg-[#F6F4EF] px-6 py-3.5 border-t border-black/10 flex items-center justify-between font-mono text-[11px] text-gray-500">
              <span>Owner &middot; Corporate Communications</span>
              <span>Reviewed &middot; [date]</span>
            </div>
          </div>

          {/* Right Column: Media Studio Image & Do Not Infer Box */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Box using /images/press/5.png */}
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900">
              <Image
                src="/images/press/5.png"
                alt="Executive broadcast interview session in studio setup"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Do Not Infer Notice Box */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000000D] flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                DO NOT INFER
              </span>
              <p className="text-xs sm:text-[12.5px] text-[#4B5563] leading-relaxed font-normal">
                Market leadership, scale, exclusivity, separate incorporation of
                Zoikorum, ownership percentages or additional offices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
