"use client";

import React from "react";
import Image from "next/image";

export default function EnterprisePolicyProfiles() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Policy profiles & eligibility
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Set the requirements once. Apply them to every engagement that
            follows.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Enterprise requirements shape each engagement, and every result
            explains itself. Policies are defined and evaluated in the Policy
            Engine; this is a read-only view.
          </p>
        </div>

        {/* Image Container */}
        <div className="relative w-full rounded-3xl overflow-hidden">
          <Image
            src="/images/enterprises/3.png"
            alt="Policy profiles and eligibility interface illustration showing centralized requirements applied across multiple enterprise teams"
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
