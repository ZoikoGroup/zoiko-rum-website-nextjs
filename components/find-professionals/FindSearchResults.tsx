"use client";

import React from "react";
import Image from "next/image";

export default function FindSearchResults() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-6xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Search results
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Professionals and firms matching your search.
          </h2>

          <p className="text-gray-600 max-w-xl text-base md:text-lg leading-relaxed">
            Your words stay visible, every filter can be removed, and every
            result explains why it appeared.
          </p>
        </div>

        {/* Feature Preview Image Container */}
        <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden">
          <Image
            src="/images/find/10.png"
            alt="Search results interface preview showing matching professionals and firms with clear filters"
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
