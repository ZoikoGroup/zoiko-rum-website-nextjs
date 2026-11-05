"use client";

import React from "react";
import { Check, X } from "lucide-react";

interface BoundaryPoint {
  text: string;
}

const AUDITABILITY_SUPPORTS: BoundaryPoint[] = [
  {
    text: "Connecting material actions to durable source records.",
  },
  {
    text: "Showing actor and authority where the source allows.",
  },
  {
    text: "Preserving version and correction relationships.",
  },
  {
    text: "Governance review and permissioned evidence retrieval.",
  },
];

const DOES_NOT_CERTIFY: BoundaryPoint[] = [
  {
    text: "Legal or regulatory compliance.",
  },
  {
    text: "Evidentiary sufficiency for any proceeding.",
  },
  {
    text: "Immutable or permanent retention.",
  },
  {
    text: "That every action is recorded.",
  },
];

export default function AuditabilityBoundariesSection() {
  return (
    <section
      id="auditability-boundaries"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              BOUNDARIES
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            What auditability is <br />
            <span className="text-[#0E5A44]">— and what it isn't.</span>
          </h2>
        </div>

        {/* 2-Column Side-by-Side Card Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Card: Auditability Supports (Light Card) */}
          <div className="bg-white rounded-[28px] p-6 sm:p-8 lg:p-10 border border-black/10 shadow-[0_4px_16px_#0000000F] flex flex-col gap-6">
            <h3 className="text-lg font-bold text-[#111827] tracking-tight">
              Auditability supports
            </h3>

            <div className="flex flex-col divide-y divide-black/10">
              {AUDITABILITY_SUPPORTS.map((item, idx) => (
                <div
                  key={idx}
                  className="py-4 first:pt-0 last:pb-0 flex items-center gap-3"
                >
                  <Check className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: It does not itself certify (Dark Card) */}
          <div className="bg-[#11161D] rounded-[28px] p-6 sm:p-8 lg:p-10 border border-[#11161D] shadow-[0_8px_24px_#00000033] flex flex-col gap-6 text-white">
            <h3 className="text-lg font-bold text-white tracking-tight">
              It does not itself certify
            </h3>

            <div className="flex flex-col divide-y divide-white/10">
              {DOES_NOT_CERTIFY.map((item, idx) => (
                <div
                  key={idx}
                  className="py-4 first:pt-0 last:pb-0 flex items-center gap-3"
                >
                  <X className="w-4 h-4 text-gray-400 shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                    {item.text}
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
