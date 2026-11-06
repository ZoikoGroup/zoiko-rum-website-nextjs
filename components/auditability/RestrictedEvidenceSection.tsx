"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface RestrictedPoint {
  text: string;
}

const RESTRICTED_POINTS: RestrictedPoint[] = [
  {
    text: "“No permitted events to show” never implies nothing happened.",
  },
  {
    text: "Private disputes and concerns are permission-scoped by default.",
  },
  {
    text: "Data minimization for sensitive evidence.",
  },
];

export default function RestrictedEvidenceSection() {
  return (
    <section
      id="restricted-evidence"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Feature Image Container using /images/audit/12.png */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[440px] rounded-[32px] overflow-hidden">
            <Image
              src="/images/audit/12.png"
              alt="Professional working on secure workstation managing restricted evidence and least-privilege boundaries"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Right Column: Content Details */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#0E5A44] uppercase">
                  PERMISSIONS & PRIVACY
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
                Restricted evidence <br />
                <span className="text-[#0E5A44]">stays restricted.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed max-w-xl">
              Traceability follows tenant and least-privilege boundaries. If you
              can't see something, the page shows a neutral access state — never
              hidden metadata.
            </p>

            {/* Checkmark List */}
            <div className="flex flex-col gap-3 pt-2">
              {RESTRICTED_POINTS.map((point, idx) => (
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
          </div>
        </div>
      </div>
    </section>
  );
}
