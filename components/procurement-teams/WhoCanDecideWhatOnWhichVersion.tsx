"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

export default function WhoCanDecideWhatOnWhichVersion() {
  const [activeState, setActiveState] = useState("Pending");

  const states = [
    "Not required",
    "Pending",
    "Approved",
    "Rejected",
    "Changes requested",
    "Superseded",
  ];

  const decisionDetails = [
    { label: "Object / version", value: "SOW v4" },
    { label: "Requested decision", value: "Approve execution of the SOW" },
    { label: "Created by", value: "Requester role" },
    { label: "Current stage", value: "Stage 2 of 2 · Budget owner" },
    { label: "Authority role", value: "Budget owner" },
    { label: "Evidence", value: "Rationale indicator only where permitted" },
  ];

  const bulletPoints = [
    "No timeout implies approval.",
    "Delegation can't broaden authority.",
    "A material change requires reapproval before consequential action.",
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                AUTHORITY &amp; APPROVALS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl max-w-130 md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Who can decide what{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                — on which version.
              </span>
            </h1>
          </div>

          {/* Right Action Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start md:self-auto mb-2"
          >
            Approval Workflows
            <ArrowRight className="w-4 h-4 text-[#0A6660]" />
          </a>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Interactive Decision Request Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden flex flex-col">
            {/* Card Header Bar */}
            <div className="p-6 border-b border-[#E6E2D8] flex items-center justify-between bg-[#F6F4EF]">
              <h3 className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                Decision request · Contract approval
              </h3>
              <span className="font-mono text-[9px] px-2.5 py-1 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] uppercase font-semibold">
                Pending
              </span>
            </div>

            {/* Decision Details Rows */}
            <div className="p-6 sm:p-8 flex flex-col gap-4">
              {decisionDetails.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 border-b border-[#F2EFE9] last:border-0 last:pb-0 text-xs sm:text-sm"
                >
                  <span className="text-[#777777] font-medium">
                    {item.label}
                  </span>
                  <span className="text-[#1A1A1A] font-semibold text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* State Filter Buttons Footer */}
            <div className="p-6 border-t border-[#E6E2D8] bg-[#F9F8F5]/50 flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] uppercase font-semibold text-[#777777] mr-2">
                STATE
              </span>
              {states.map((st) => {
                const isActive = activeState === st;
                return (
                  <button
                    key={st}
                    onClick={() => setActiveState(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                      isActive
                        ? "bg-[#0B0F17] text-white border-[#0B0F17] shadow-xs"
                        : "bg-white text-[#555555] border-[#E6E2D8] hover:border-[#0A6660]/40"
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Image & Checklist Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Box */}
            <div className="relative rounded-3xl overflow-hidden aspect-[16/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/pro/9.png"
                alt="Authority and approvals meeting workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Checklist Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-4">
              {bulletPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#EAF2F0] border border-[#C5DFDC] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#0A6660]" />
                  </div>
                  <span className="text-xs text-[#555555] leading-relaxed font-medium">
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
