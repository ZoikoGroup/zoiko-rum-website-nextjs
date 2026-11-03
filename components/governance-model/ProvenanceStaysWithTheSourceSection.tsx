"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface ProvenancePoint {
  text: string;
}

const PROVENANCE_POINTS: ProvenancePoint[] = [
  {
    text: "Source, version, actor and action recorded by the owning domain.",
  },
  {
    text: "Auditability and Records & Exports hold permissioned evidence.",
  },
  {
    text: "Restricted evidence stays least-privilege.",
  },
];

export default function ProvenanceStaysWithTheSourceSection() {
  return (
    <section
      id="provenance-stays-with-the-source"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Full Banner Card Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_24px_#0000002A]">
          <div className="relative min-h-[480px] sm:min-h-[520px] lg:min-h-[560px] flex items-center">
            {/* Background Image using /images/gov/11.png */}
            <Image
              src="/images/gov/11.png"
              alt="Professionals collaborating in an office setting around provenance records"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Dark Gradient Overlay for Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/40 lg:to-transparent" />

            {/* Content Grid Layout inside Banner */}
            <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Heading & Description */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-4 h-[1.5px] bg-[#34D1BF]" />
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-[#34D1BF] uppercase">
                      EVIDENCE & AUDITABILITY
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-[50px] font-semibold tracking-tight text-white leading-[1.1]">
                    Provenance stays <br />
                    <span className="text-[#34D1BF]">with the source.</span>
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-lg">
                  Governance references the authoritative record — It never
                  keeps a duplicate ledger. Evidence explains a state; it never
                  authorizes an action.
                </p>
              </div>

              {/* Right Column: Glassmorphism Bullet Cards */}
              <div className="lg:col-span-6 flex flex-col gap-3 w-full">
                {PROVENANCE_POINTS.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 rounded-2xl border border-white/15 bg-black/50 p-4 sm:p-5 backdrop-blur-md shadow-lg"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#133A3C] border border-[#34D1BF]/30 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-[#34D1BF]" />
                    </div>
                    <span className="text-xs sm:text-sm text-white font-medium leading-snug">
                      {point.text}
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
