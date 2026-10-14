"use client";

import React from "react";
import Image from "next/image";

export default function FeaturesVetting() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Image kf2.png (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full order-2 lg:order-1">
          <Image
            src="/images/key-features/kf2.png"
            alt="Multi-dimensional verification showing credentials, eligibility, and professional standing"
            width={574}
            height={574}
            className="w-full h-auto"
          />
        </div>

        {/* Right Column: Content (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
          {/* Step Number Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
              2
            </span>
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Verify what matters
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#0D1C27] tracking-tight leading-[1.12] mb-6">
            Know what was checked, and<br />
            what wasn't.
          </h2>

          {/* Description */}
          <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed max-w-xl">
            Vetting isn't a single badge. Identity, credentials, eligibility,
            professional standing and platform history appear as separate
            dimensions, each with a status in words, where the data and program
            support them.
          </p>
        </div>
      </div>
    </section>
  );
}
