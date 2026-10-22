import React from "react";
import Image from "next/image";

interface GeographyRow {
  concept: string;
  meaning: string;
  boundary: string;
}

const GEOGRAPHY_ROWS: GeographyRow[] = [
  {
    concept: "Professional location",
    meaning: "Where you or your firm are based.",
    boundary: "Not automatically where regulated services may be provided.",
  },
  {
    concept: "Work mode",
    meaning: "Remote, on-site or hybrid.",
    boundary: "An operational preference — not legal authorization.",
  },
  {
    concept: "Service geography",
    meaning: "Markets where you offer the service.",
    boundary:
      "Subject to eligibility, marketplace availability and buyer policy.",
  },
  {
    concept: "Jurisdiction eligibility",
    meaning: "Eligibility for a regulated service or context.",
    boundary: "Owned by Verification — read-only here.",
  },
  {
    concept: "Cross-border fit",
    meaning: "Contract, data, currency or local constraints.",
    boundary: "Shown as a handoff — never guessed.",
  },
] as const;

export default function GeographyWorkModeJurisdiction() {
  return (
    <section
      id="geography"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              GEOGRAPHY, WORK MODE & JURISDICTION
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] max-w-xl lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-2xl">
            Where you work isn't{" "}
            <span className="text-[#0E5A44]">where you're eligible.</span>
          </h2>
        </div>

        {/* Content Layout: Left Table Section, Right Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Concept Boundary Table (#F6F4EF rows) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {/* Table Header Bar */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono border-b border-black/10">
              <span className="col-span-4 sm:col-span-3">CONCEPT</span>
              <span className="col-span-4 sm:col-span-5">MEANING</span>
              <span className="col-span-4 sm:col-span-4">BOUNDARY</span>
            </div>

            {/* Table Rows */}
            <div className="flex flex-col gap-2.5">
              {GEOGRAPHY_ROWS.map((row, index) => (
                <div
                  key={index}
                  className="bg-[#FFFFFF] rounded-2xl p-5 sm:p-6 grid grid-cols-12 gap-4 items-start border border-black/5 text-xs"
                >
                  <span className="col-span-12 sm:col-span-3 font-bold text-[#111827]">
                    {row.concept}
                  </span>
                  <span className="col-span-12 sm:col-span-5 text-[#374151] leading-relaxed">
                    {row.meaning}
                  </span>
                  <span className="col-span-12 sm:col-span-4 text-[#855B14] font-medium leading-relaxed">
                    {row.boundary}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Portrait Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-[3/4] sm:aspect-[4/5] rounded-[32px] overflow-hidden shadow-lg border border-black/10 bg-gray-100">
              <Image
                src="/images/avail/10.png"
                alt="Professional reviewing jurisdiction documents and notes"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
