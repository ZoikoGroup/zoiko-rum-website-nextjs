"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface JurisdictionRule {
  text: string;
}

const JURISDICTION_RULES: JurisdictionRule[] = [
  {
    text: "Eligibility is shown in its service and jurisdiction context.",
  },
  {
    text: "Regulated services follow applicable rules.",
  },
  {
    text: "Payment mechanisms and features may differ by market.",
  },
] as const;

export default function JurisdictionAwarenessSection() {
  return (
    <section
      id="jurisdiction-awareness"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Full-bleed Banner Container with Image Background */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A]">
          <div className="relative min-h-[460px] sm:min-h-[500px]">
            {/* Background Image */}
            <Image
              src="/images/why/14.png"
              alt="Global team collaborating across borders with jurisdiction awareness"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Dark Gradient Overlay for High Contrast Legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/45" />

            {/* Banner Layout Grid */}
            <div className="relative z-10 flex min-h-[460px] sm:min-h-[500px] flex-col lg:flex-row items-start lg:items-end justify-between p-6 sm:p-12 lg:p-14 gap-8">
              {/* Left Column: Heading & Subtitle */}
              <div className="flex flex-col items-start max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    GLOBAL WITH JURISDICTION AWARENESS
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold leading-[1.08] tracking-tight text-white mb-6">
                  Access expertise <br />
                  across borders <br />
                  <span className="text-[#9ED6CF]">— respecting</span> <br />
                  <span className="text-[#9ED6CF]">what varies.</span>
                </h2>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-md">
                  Eligibility, regulated services, payments and legal
                  requirements vary by jurisdiction.
                </p>
              </div>

              {/* Right Column: Glassmorphism Glass Rule Cards */}
              <div className="flex flex-col gap-3 w-full lg:max-w-md">
                {JURISDICTION_RULES.map((rule, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-black/40 p-4 sm:p-4.5 backdrop-blur-md"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#9ED6CF]" />
                    </div>
                    <span className="text-xs sm:text-[13px] font-medium text-gray-200 leading-snug">
                      {rule.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
