"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

interface AiTraceabilityPoint {
  text: string;
}

const AI_TRACEABILITY_POINTS: AiTraceabilityPoint[] = [
  {
    text: "Bounded AI assistance metadata, where implemented.",
  },
  {
    text: "Explanations link back to source events.",
  },
  {
    text: "Gaps stay visible as gaps.",
  },
];

export default function AiTraceabilitySection() {
  return (
    <section
      id="ai-traceability"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Details & Checkmarks */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#0E5A44] uppercase">
                  AI TRACEABILITY
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
                AI can explain <span className="text-[#0E5A44]">— it</span>{" "}
                <br />
                <span className="text-[#0E5A44]">can't invent the record.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed max-w-xl">
              AI may assist explanation from approved sources. It cannot create
              missing events or authoritative reasons.
            </p>

            {/* Checkmark List */}
            <div className="flex flex-col gap-3 pt-2">
              {AI_TRACEABILITY_POINTS.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#E6F4F1] border border-[#34D1BF]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-[#0E5A44]" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#111827] font-medium leading-relaxed">
                    {point.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Link Callout */}
            <div className="pt-2">
              <Link
                href="/governance/ai-transparency"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group font-mono"
              >
                <span>AI Transparency</span>
                <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Feature Image Container using /images/audit/13.png */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[440px] rounded-[32px] overflow-hidden bg-gray-900 border border-black/10 shadow-[0_4px_20px_#0000001A]">
            <Image
              src="/images/audit/13.png"
              alt="Data analyst comparing AI explanations against source audit records in workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
