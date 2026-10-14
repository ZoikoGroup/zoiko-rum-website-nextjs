"use client";

import React from "react";
import Image from "next/image";

export default function FeaturesAuthority() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Image kf4.png (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full order-2 lg:order-1">
          <Image
            src="/images/key-features/kf4.png"
            alt="Governed contracting showing approval authority, signatures, and agreement attached to the work"
            width={574}
            height={472}
            className="w-full h-auto"
          />
        </div>

        {/* Right Column: Content (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
          {/* Step Number Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
              4
            </span>
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Contract with clear authority
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#0D1C27] tracking-tight leading-[1.12] mb-6">
            Keep agreement, authority<br />
            and approval attached to the<br />
            work.
          </h2>

          {/* Description */}
          <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed max-w-xl">
            Buyers review the governing scope and complete required approvals
            before execution. Professionals accept obligations and sign against
            the same engagement context.
          </p>
        </div>
      </div>
    </section>
  );
}
