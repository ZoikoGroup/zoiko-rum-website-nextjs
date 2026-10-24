"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

interface ProgramFeature {
  text: string;
}

const PROGRAM_FEATURES: ProgramFeature[] = [
  {
    text: "Program context summaries where configured.",
  },
  {
    text: "Org admins never gain reporter identity or restricted evidence by default.",
  },
  {
    text: "Case states come from the authoritative reporting service.",
  },
] as const;

export default function EnterpriseSection() {
  return (
    <section
      id="enterprise"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Banner Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A]">
          <div className="relative min-h-[460px] sm:min-h-[500px]">
            {/* Background Image */}
            <Image
              src="/images/rep/13.png"
              alt="Enterprise team collaborating on laptops in a modern workspace"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Ambient Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F151BE5] via-[#0F151B8C] to-[#0F151B4D]" />

            {/* Banner Content Container */}
            <div className="relative z-10 flex min-h-[460px] sm:min-h-[500px] flex-col lg:flex-row items-start lg:items-end justify-between p-6 sm:p-12 lg:p-14 gap-8">
              {/* Left Title & Button Block */}
              <div className="flex flex-col items-start max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    FOR ENTERPRISE &amp; PROGRAMS
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold leading-[1.08] tracking-tight text-white mb-8">
                  Organization <br />
                  roles <span className="text-[#9ED6CF]">— without</span> <br />
                  <span className="text-[#9ED6CF]">expanding</span> <br />
                  <span className="text-[#9ED6CF]">evidence access.</span>
                </h2>

                <Link
                  href="/enterprise/access"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-xs font-bold text-[#111827] hover:bg-gray-100 transition-colors shadow-sm"
                >
                  Enterprise Access
                </Link>
              </div>

              {/* Right Checklist Feature Cards */}
              <div className="flex flex-col gap-3 w-full lg:max-w-md">
                {PROGRAM_FEATURES.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-black/40 p-4 sm:p-4.5 backdrop-blur-md"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#9ED6CF]" />
                    </div>
                    <span className="text-xs sm:text-[13px] font-medium text-gray-200 leading-snug">
                      {feature.text}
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
