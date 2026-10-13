"use client";

import React from "react";
import Image from "next/image";

export default function ProfessionalCommercialAvailability() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Description */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Commercial & availability
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-6">
            Stay in control of how and when you work.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-normal mb-6 max-w-xl">
            Show a rate, a starting price or ask buyers to request a quote,
            where your category allows. Final terms are agreed in each
            engagement.
          </p>

          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-xl">
            Fees, taxes and payouts are handled separately and are never shown
            on your public profile.
          </p>
        </div>

        {/* Right Column: Section Illustration */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm">
            <Image
              src="/images/become/4.png"
              alt="Commercial and availability controls illustration showing schedule management and pricing model configuration"
              fill
              className="object-cover"
              sizes="(max-w-7xl) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
