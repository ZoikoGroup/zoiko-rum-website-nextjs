"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function PostRequirement() {
  const [serviceArea, setServiceArea] = useState("Not sure");
  const [timing, setTiming] = useState("Flexible");
  const [outcome, setOutcome] = useState("");

  return (
    <section
      id="post-requirement"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              POST A FINANCE & ACCOUNTING REQUIREMENT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Describe the outcome — <br />
            <span className="text-[#0E5A44]">
              not your confidential financials.
            </span>
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Form Demo Preview Card */}
          <div className="lg:col-span-8 bg-white rounded-[28px] border border-black/10 overflow-hidden shadow-[0_4px_12px_#0000001A]">
            {/* Header Bar */}
            <div className="bg-[#F6F4EF] p-5 border-b border-black/10 flex items-center justify-between gap-4">
              <span className="text-sm font-bold text-[#111827]">
                Requirement preview · demo
              </span>
              <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-white text-[#6B7280] border border-black/10 shadow-2xs">
                Not submitted
              </span>
            </div>

            {/* Form Body Container */}
            <div className="p-6 sm:p-8 flex flex-col gap-6">
              {/* Privacy/Confidentiality Warning Callout */}
              <div className="bg-[#F5ECE0] border border-black/10 rounded-2xl p-4 flex items-start gap-3 text-[#855B14]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed font-medium">
                  Don&apos;t enter bank or card credentials, tax IDs, full
                  financial statements, payroll data or other confidential
                  client information. Share high-level context; detailed
                  documents move only through approved engagement workflows.
                </p>
              </div>

              {/* Input Row: Service Area & Timing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Service Area Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#111827]">
                    Service area
                  </label>
                  <input
                    type="text"
                    value={serviceArea}
                    onChange={(e) => setServiceArea(e.target.value)}
                    className="w-full border border-black/10 rounded-xl px-4 py-3 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors font-medium"
                    placeholder="e.g. FP&A, Tax advisory"
                  />
                </div>

                {/* Timing Input */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-[#111827]">
                      Timing
                    </label>
                    <span className="text-[10px] font-mono text-[#6B7280]">
                      optional
                    </span>
                  </div>
                  <input
                    type="text"
                    value={timing}
                    onChange={(e) => setTiming(e.target.value)}
                    className="w-full border border-black/10 rounded-xl px-4 py-3 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors font-medium"
                    placeholder="e.g. Immediate, Flexible"
                  />
                </div>
              </div>

              {/* Textarea: Outcome You Need */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#111827]">
                  Outcome you need
                </label>
                <textarea
                  rows={4}
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                  placeholder="e.g., Build a 12-month planning model for an expansion program."
                  className="w-full border border-black/10 rounded-2xl p-4 text-xs text-[#111827] placeholder:text-[#9CA3AF] focus:outline-hidden focus:border-[#0E5A44] transition-colors font-medium resize-none"
                />
              </div>
            </div>

            {/* Footer Bar */}
            <div className="bg-[#FCFBF9] p-5 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0E5A44]" />
                <span className="text-[11px] font-mono text-[#6B7280]">
                  Draft · demo only
                </span>
              </div>

              <Link
                href="/post-a-requirement"
                className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
              >
                Continue to Post a Requirement
              </Link>
            </div>
          </div>

          {/* Right Column: Image and AI Boundary Card */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Image Card */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/tech/12.png"
                alt="Individual working on requirement details in desk workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            {/* AI Boundary Card */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                AI BOUNDARY
              </span>
              <p className="text-xs text-[#374151] leading-relaxed font-normal">
                AI may help structure your description — it never diagnoses a
                financial need, recommends a regulated service or picks the
                professional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
