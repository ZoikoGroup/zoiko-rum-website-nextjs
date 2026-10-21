import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface ReviewRow {
  label: string;
  value: string;
  isIllustrative?: boolean;
}

const REVIEW_ROWS: ReviewRow[] = [
  { label: "Milestone / version", value: "M2 · Build · v1" },
  { label: "Governing scope", value: "SOW v3" },
  { label: "Amount / currency", value: "12,000.00 EXA", isIllustrative: true },
  { label: "Fees", value: "[Authoritative fee] · Estimate" },
  { label: "Authority", value: "You can fund · approval granted (v1)" },
  {
    label: "Payment handoff",
    value: "Approved provider flow · no credentials here",
  },
] as const;

const CHECKLIST_ITEMS = [
  "The server reruns preflight and revalidates version, amount, permission and approval before any operation.",
  "One idempotent operation per obligation — a second click resolves to the same operation.",
  'A provider redirect "success" is Processing, never Funding confirmed.',
] as const;

export default function FundingReview(): React.JSX.Element {
  return (
    <section
      id="funding"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FUNDING REVIEW
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#111827] leading-tight">
              Know exactly what you are funding{" "}
              <span className="text-[#0E5A44]">before you commit.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Try it: confirm, return from the provider, then wait for source
              confirmation — or simulate an amount change mid-flow.
            </p>
          </div>
        </div>

        {/* Main Grid Layout: Interactive Card Left, Image & Checklist Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Interactive Funding Review Card */}
          <div className="lg:col-span-7 bg-[#F7F5F0] rounded-3xl overflow-hidden border border-black/10 shadow-sm">
            {/* Top Header Banner (Cream Background #F7F5F0) */}
            <div className="px-6 py-4 sm:px-8 sm:py-5 flex items-center justify-between">
              <span className="text-sm sm:text-base font-bold text-[#111827]">
                Funding review · M2 · Build
              </span>
              <span className="bg-[#EFECE6] text-[#374151] border border-black/5 text-xs font-medium px-3 py-1 rounded-full">
                Ready to fund
              </span>
            </div>

            {/* Middle Main Section (Pure White Background #FFFFFF) */}
            <div className="bg-white p-6 sm:p-8">
              {/* Status Pills */}
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <span className="bg-[#111827] text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-xs">
                  Review
                </span>
                <span className="bg-white border border-black/15 text-[#6B7280] text-xs font-medium px-4 py-1.5 rounded-full">
                  Initiated
                </span>
                <span className="bg-white border border-black/15 text-[#6B7280] text-xs font-medium px-4 py-1.5 rounded-full">
                  Processing
                </span>
                <span className="bg-white border border-black/15 text-[#6B7280] text-xs font-medium px-4 py-1.5 rounded-full">
                  Confirmed
                </span>
              </div>

              {/* Review Data Rows */}
              <div className="flex flex-col divide-y divide-black/5">
                {REVIEW_ROWS.map((row, index) => (
                  <div
                    key={index}
                    className="py-3.5 flex items-center justify-between text-xs sm:text-sm"
                  >
                    <span className="text-[#6B7280] font-normal">
                      {row.label}
                    </span>
                    <div className="flex items-center gap-2 text-right">
                      <span className="font-semibold text-[#111827]">
                        {row.value}
                      </span>
                      {row.isIllustrative && (
                        <span className="bg-[#F3EFEA] text-[#92400E] border border-[#E5DFD5] text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                          ILLUSTRATIVE
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Footer Banner (Cream Background #F7F5F0) */}
            <div className="px-6 py-4 sm:px-8 sm:py-5 flex bg-[#FCFBF9] flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href="#"
                className="w-full sm:w-auto text-center bg-white border border-black/15 hover:bg-gray-50 text-[#111827] text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-2xs"
              >
                Simulate amount change
              </a>
              <a
                href="#"
                className="w-full sm:w-auto text-center bg-[#0E5A44] hover:bg-[#0B4836] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors shadow-xs"
              >
                Confirm funding
              </a>
            </div>
          </div>

          {/* Right Column: Workspace Image & Verification Checkmarks */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Container */}
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-100">
              <Image
                src="/images/fund/12.png"
                alt="Workspace professional reviewing funding"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Checklist Box */}
            <div className="bg-white border border-black/5 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
              {CHECKLIST_ITEMS.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E1EDE8] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#0E5A44]" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
