"use client";

import React from "react";
import Image from "next/image";

export default function EnterpriseOverlay() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Content (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#63D6A6] font-semibold text-xs sm:text-sm tracking-wide">
              — Enterprise overlay
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-white tracking-tight leading-[1.1] mb-6">
            Marketplace speed.<br />
            Enterprise control.
          </h2>

          {/* Body */}
          <p className="text-[#9DB0BD] text-base lg:text-[17px] leading-relaxed font-normal max-w-lg">
            Enterprise is a layer on the same six stages, not a separate
            journey. Here&apos;s where organizational controls add requirements.
          </p>
        </div>

        {/* Right Column: Visual hiw8.png (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <Image
            src="/images/how-it-works/hiw8.png"
            alt="Marketplace speed with Enterprise control"
            width={682}
            height={682}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
