import React from "react";
import Image from "next/image";
import { AlertTriangle } from "lucide-react";

interface ComparisonRow {
  field: string;
  before: string;
  now: string;
  isStrikethroughBefore?: boolean;
  isReviewRequired?: boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  { field: "Version", before: "v1", now: "v2" },
  {
    field: "Amount",
    before: "12,000.00 EXA*",
    now: "14,500.00 EXA*",
    isStrikethroughBefore: true,
  },
  {
    field: "Funding",
    before: "Confirmed (historical)",
    now: "Review required",
    isReviewRequired: true,
  },
] as const;

const TRIGGER_CHIPS = [
  "Milestone version",
  "Amount",
  "Currency",
  "Participant",
  "Policy",
  "Governing agreement",
] as const;

export default function ChangesReEvaluation(): React.JSX.Element {
  return (
    <section
      id="holds"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              CHANGES & RE-EVALUATION
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] max-w-4xl leading-tight">
            When the milestone changes, funding{" "}
            <span className="text-[#0E5A44]">
              doesn&apos;t stay silently stale.
            </span>
          </h2>
        </div>

        {/* Main Grid: Combined Single Card Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Combined Single Outer Container */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Single Combined Outer Card */}
            <div className="rounded-2xl border border-black/10 overflow-hidden bg-white shadow-xs">
              {/* Top Warning Alert Section */}
              <div className="bg-[#F6EFE0] p-5 sm:p-6 flex items-start gap-3.5 border-b border-[#EBE0C9]">
                <div className="w-5 h-5 rounded-full bg-[#E8DBBC] flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#855B14]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-[#111827] mb-1">
                    This milestone changed. Funding needs review.
                  </span>
                  <p className="text-xs text-[#525252] leading-relaxed font-normal">
                    M2 moved from v1 to v2. The confirmed v1 funding stays in
                    the record; any adjustment routes through the authoritative
                    payment or refund flow.
                  </p>
                </div>
              </div>

              {/* Bottom Table Section */}
              <div className="bg-white">
                <div className="grid grid-cols-12 px-6 py-3.5 border-b border-black/5 text-[10px] font-bold text-[#8E8E8E] uppercase tracking-widest font-mono">
                  <div className="col-span-4">FIELD</div>
                  <div className="col-span-4">BEFORE (V1)</div>
                  <div className="col-span-4">NOW (V2)</div>
                </div>

                <div className="flex flex-col divide-y divide-black/5">
                  {COMPARISON_ROWS.map((row, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-12 px-6 py-4 items-center text-xs sm:text-sm"
                    >
                      <div className="col-span-4 font-bold text-[#111827]">
                        {row.field}
                      </div>
                      <div
                        className={`col-span-4 text-[#6B7280] ${row.isStrikethroughBefore ? "line-through decoration-[#9CA3AF]" : ""}`}
                      >
                        {row.before}
                      </div>
                      <div className="col-span-4 flex items-center">
                        {row.isReviewRequired ? (
                          <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-xs font-semibold px-3 py-1 rounded-full">
                            {row.now}
                          </span>
                        ) : (
                          <span className="font-semibold text-[#111827]">
                            {row.now}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Trigger Chips Section */}
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-3 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-[10px] font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  MATERIAL CHANGES THAT TRIGGER RE-EVALUATION
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRIGGER_CHIPS.map((chip, index) => (
                  <span
                    key={index}
                    className="bg-white border border-black/15 text-[#374151] text-xs font-medium px-3.5 py-1.5 rounded-full shadow-2xs"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Featured Image */}
          <div className="lg:col-span-5 relative w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-100">
              <Image
                src="/images/fund/15.png"
                alt="Professionals reviewing changes and re-evaluations with financial metrics"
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
