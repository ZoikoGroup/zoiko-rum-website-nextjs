"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function ScopedAuthorizedReasonedAndRecorded() {
  const [requestedScope, setRequestedScope] = useState("engagement");
  const [reasonCategory, setReasonCategory] = useState("");
  const [justification, setJustification] = useState("");

  const bulletPoints = [
    "No blanket bypass — scope and source are always shown.",
    "An approved exception satisfies one control within its scope only.",
    "AI never approves exceptions.",
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                EXCEPTIONS WITHOUT HIDDEN SHORTCUTS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Scoped, authorized,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                reasoned and recorded.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Only where the authoritative policy supports it — never a universal
            override.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Interactive Form Card */}
          <div className="lg:col-span-7 bg-[#FBF9F5] rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden flex flex-col">
            {/* Form Header Bar */}
            <div className="p-6 border-b border-[#E6E2D8] flex items-center justify-between bg-white/60">
              <h3 className="text-sm sm:text-base font-semibold text-[#1A1A1A]">
                Request exception - Contract scope review
              </h3>
              <span className="font-mono text-[9px] px-2.5 py-1 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] uppercase font-semibold">
                DEMO
              </span>
            </div>

            {/* Form Body */}
            <div className="p-6 sm:p-8 flex flex-col gap-6 bg-white">
              {/* Control / Requirement (Disabled Input) */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#1A1A1A]">
                  Control / requirement
                </label>
                <div className="bg-[#F7F5F0] border border-[#E6E2D8] rounded-xl p-3.5 text-xs text-[#555555] font-medium">
                  Contract scope review · system-selected (cannot be
                  changed)
                </div>
              </div>

              {/* Requested Scope (Radio Cards) */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#1A1A1A]">
                  Requested scope
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setRequestedScope("engagement")}
                    className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2.5 transition-all cursor-pointer ${
                      requestedScope === "engagement"
                        ? "bg-[#EAF2F0] border-[#0A6660] text-[#0A6660] font-semibold"
                        : "bg-white border-[#E6E2D8] text-[#555555] hover:border-[#0A6660]/40"
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        requestedScope === "engagement"
                          ? "border-[#0A6660] bg-[#0A6660]"
                          : "border-[#777777]"
                      }`}
                    >
                      {requestedScope === "engagement" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    This engagement only
                  </button>

                  <button
                    type="button"
                    onClick={() => setRequestedScope("sow")}
                    className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2.5 transition-all cursor-pointer ${
                      requestedScope === "sow"
                        ? "bg-[#EAF2F0] border-[#0A6660] text-[#0A6660] font-semibold"
                        : "bg-white border-[#E6E2D8] text-[#555555] hover:border-[#0A6660]/40"
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        requestedScope === "sow"
                          ? "border-[#0A6660] bg-[#0A6660]"
                          : "border-[#777777]"
                      }`}
                    >
                      {requestedScope === "sow" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    This SOW version only
                  </button>

                  <button
                    type="button"
                    onClick={() => setRequestedScope("date")}
                    className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2.5 transition-all cursor-pointer ${
                      requestedScope === "date"
                        ? "bg-[#EAF2F0] border-[#0A6660] text-[#0A6660] font-semibold"
                        : "bg-white border-[#E6E2D8] text-[#555555] hover:border-[#0A6660]/40"
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        requestedScope === "date"
                          ? "border-[#0A6660] bg-[#0A6660]"
                          : "border-[#777777]"
                      }`}
                    >
                      {requestedScope === "date" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    Until a defined review date
                  </button>
                </div>
              </div>

              {/* Reason Category */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#1A1A1A]">
                  Reason category
                </label>
                <select
                  value={reasonCategory}
                  onChange={(e) => setReasonCategory(e.target.value)}
                  className="bg-white border border-[#E6E2D8] rounded-xl p-3 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#0A6660]"
                >
                  <option value="">Select...</option>
                  <option value="emergency">Emergency Operational Need</option>
                  <option value="legacy">Legacy Contract Grandfathering</option>
                  <option value="executive">Executive Board Approval</option>
                </select>
              </div>

              {/* Justification */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#1A1A1A]">
                  Justification
                </label>
                <textarea
                  rows={3}
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  placeholder="Explain the request. Avoid unnecessary sensitive data."
                  className="bg-white border border-[#E6E2D8] rounded-xl p-3 text-xs text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A6660] resize-none"
                />
              </div>
            </div>

            {/* Form Footer Bar */}
            <div className="p-6 border-t border-[#E6E2D8] bg-[#F7F5F0] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11px] text-[#777777] leading-relaxed">
                Routes to the authorized exception approver · recorded
              </span>
              <button
                type="button"
                className="w-full sm:w-auto bg-[#8C939A] hover:bg-[#0A6660] text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors shadow-sm cursor-pointer"
              >
                Request exception
              </button>
            </div>
          </div>

          {/* Right Column: Image & Bullet Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Box */}
            <div className="relative rounded-3xl overflow-hidden aspect-[16/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/eng/12.png"
                alt="Exceptions workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Checklist Card */}
            <div className="bg-[#FBF9F5] rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-4">
              {bulletPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#EAF2F0] border border-[#C5DFDC] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#0A6660]" />
                  </div>
                  <span className="text-xs text-[#555555] leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
