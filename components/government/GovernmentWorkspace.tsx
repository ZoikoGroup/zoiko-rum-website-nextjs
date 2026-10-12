"use client";

import React from "react";
import Image from "next/image";

export default function GovernmentWorkspace() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col">
        {/* Section Header */}
        <div className="max-w-4xl mb-6 md:px-12 flex flex-col">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              Government engagement workspace
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            One governed view of the need, the expertise, the authority, and the
            record.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Select a state to see how the workspace explains what is happening
            and who can act next.
          </p>
        </div>

        {/* Image Container */}
        <div className="relative w-full rounded-3xl overflow-hidden">
          <Image
            src="/images/government/2.png"
            alt="Government engagement workspace showing an interconnected dashboard of platforms, workstations, and security shield"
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
