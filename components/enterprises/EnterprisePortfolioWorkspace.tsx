"use client";

import React from "react";
import Image from "next/image";

export default function EnterprisePortfolioWorkspace() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Enterprise portfolio workspace
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Portfolio visibility without a second source of truth.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Authorized users see engagement status across programs and teams.
            Each view explains where action is required and routes to the system
            that owns the decision.
          </p>
        </div>

        {/* Image Container */}
        <div className="relative w-full rounded-3xl overflow-hidden">
          <Image
            src="/images/enterprises/6.png"
            alt="Enterprise portfolio workspace illustration showing cross-team visibility, connected workstations, and centralized control hub"
            width={1400}
            height={900}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
