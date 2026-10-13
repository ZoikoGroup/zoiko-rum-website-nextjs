"use client";

import React from "react";
import Image from "next/image";

export default function ProfessionalApplicationWorkspace() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Your application workspace
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            See what’s complete, pending and ready.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Save and come back anytime. Select a status to see how the workspace
            explains what’s happening and what to do next.
          </p>
        </div>

        {/* Hero Image Container */}
        <div className="relative w-full aspect-[15/9] rounded-3xl overflow-hidden">
          <Image
            src="/images/become/2.png"
            alt="Application workspace interface showing status tracking across complete, pending, and ready stages"
            fill
            className="object-cover"
            sizes="(max-w-7xl) 100vw, 100vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
