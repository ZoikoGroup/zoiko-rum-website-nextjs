import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function ConsPostReq() {
  return (
    <section
      id="post-requirement"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              POST A CONSULTING REQUIREMENT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] max-w-xl lg:text-[56px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Describe the business challenge{" "}
            <span className="text-[#0E5A44]">— minimum necessary detail.</span>
          </h2>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Card Container */}
          <div className="lg:col-span-8 rounded-[28px] overflow-hidden border border-black/10 shadow-sm flex flex-col">
            {/* Card Header (#F6F4EF) */}
            <div className="bg-[#F6F4EF] p-5 sm:p-6 flex items-center justify-between border-b border-black/5">
              <span className="text-sm font-bold text-[#111827]">
                Requirement preview · demo
              </span>
              <span className="text-[11px] font-mono text-[#6B7280] bg-white px-3 py-1 rounded-full border border-black/5">
                Not submitted
              </span>
            </div>

            {/* Card Body (White) */}
            <div className="bg-white p-6 sm:p-8 flex flex-col gap-6">
              {/* Warning Callout Box (#F5ECE0 / Amber-tinted) */}
              <div className="bg-[#F5ECE0] border border-[#E5D7BF] rounded-2xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-[#855B14] shrink-0 mt-0.5" />
                <p className="text-xs text-[#855B14] leading-relaxed font-normal">
                  Don't upload confidential strategy documents, board materials,
                  unreleased financials or personal data here. Share them only
                  through an authorized engagement workflow once protections and
                  permissions are in place.
                </p>
              </div>

              {/* Input Row: Area & Timing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#111827]">
                    Area
                  </label>
                  <div className="w-full bg-white border border-black/15 rounded-xl p-3.5 text-xs text-[#374151]">
                    Not sure
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#111827]">
                      Timing
                    </label>
                    <span className="text-[10px] font-mono text-[#9CA3AF]">
                      optional
                    </span>
                  </div>
                  <div className="w-full bg-white border border-black/15 rounded-xl p-3.5 text-xs text-[#374151]">
                    Flexible
                  </div>
                </div>
              </div>

              {/* Textarea Field: Business challenge */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#111827]">
                  Business challenge
                </label>
                <div className="w-full bg-white border border-black/15 rounded-2xl p-4 min-h-[110px] text-xs text-[#9CA3AF] leading-relaxed">
                  e.g., We need to redesign how our regional teams coordinate
                  delivery.
                </div>
              </div>
            </div>

            {/* Card Footer (#FCFBF9) */}
            <div className="bg-[#FCFBF9] p-5 sm:p-6 border-t border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280]">
                <span className="w-2 h-2 rounded-full bg-[#0E5A44]" />
                <span>Draft · demo only</span>
              </div>

              <Link
                href="/post-a-requirement"
                className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
              >
                Continue to Post a Requirement
              </Link>
            </div>
          </div>

          {/* Right Side Column: Image & Matching Boundary Box */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Image Box */}
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden shadow-md border border-black/10 bg-gray-100">
              <Image
                src="/images/tech/12.png"
                alt="Consultant working on laptop in modern office space"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Matching Boundary Card (White) */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-2xs flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-widest text-[#0A6660] uppercase font-mono mb-2">
                MATCHING
              </span>

              <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                Explainable factors only — no diagnosis, no unsupported “best”
                consultant.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
