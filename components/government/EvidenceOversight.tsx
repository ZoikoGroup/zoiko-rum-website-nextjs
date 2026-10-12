"use client";

import React from "react";
import Image from "next/image";

export default function EvidenceOversight() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              Evidence & oversight
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Leave a clearer, source-linked record of what happened and why.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Oversight views are read-only. Every event names what changed, who
            acted, when, on which version, and which domain owns it.
          </p>
        </div>

        {/* Image Container */}
        <div className="relative w-full overflow-hidden">
          <Image
            src="/images/government/6.png"
            alt="Evidence and oversight view illustration showing event logs, read-only audit trails, and source-linked records"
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
