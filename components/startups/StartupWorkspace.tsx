"use client";

import React from "react";
import Image from "next/image";

export default function StartupWorkspace() {
  return (
    <section className="relative w-full bg-white text-[#0A1922] px-6 sm:px-10 lg:px-20 py-28">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
            Startup expertise workspace
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0A1922] tracking-tight leading-[1.15] mb-5">
            One need. One place for everything after the match.
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal">
            From a defined need to a completed engagement, keep the context together: who you are considering, what was proposed, which version governs, what is being delivered and what happens next.
          </p>
        </div>

        {/* Workspace Photographic Mockup */}
        <div className="relative w-full rounded-[22px] overflow-hidden border border-gray-200/80 shadow-2xl bg-[#0E2430]">
          <Image
            src="/images/startups/workspace-preview.png"
            alt="ZoikoRum Startup Expertise Workspace"
            width={1136}
            height={568}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
