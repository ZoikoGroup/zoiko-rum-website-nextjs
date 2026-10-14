"use client";

import React from "react";
import Image from "next/image";

export default function FeaturesPayments() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Content (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Step Number Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
              6
            </span>
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Protect payment workflows
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#0D1C27] tracking-tight leading-[1.12] mb-6">
            Connect payment state<br />
            to the engagement,<br />
            where supported.
          </h2>

          {/* Description */}
          <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed max-w-xl">
            Payment protection can connect funding and release to milestones,
            acceptance, approvals, holds and dispute state. The provider's role,
            protections, fees and availability are disclosed in the applicable
            flow.
          </p>
        </div>

        {/* Right Column: Hero Visual kf5.png (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <Image
            src="/images/key-features/kf5.png"
            alt="Milestone payment protection, escrow funding, and governed release states"
            width={682}
            height={457}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
