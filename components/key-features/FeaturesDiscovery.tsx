"use client";

import React from "react";
import Image from "next/image";

export default function FeaturesDiscovery() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Content (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Step Number Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#0B6657] text-white flex items-center justify-center text-xs font-bold shrink-0">
              1
            </span>
            <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
              Discover the right expertise
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#0D1C27] tracking-tight leading-[1.12] mb-8">
            Start with the expertise<br />
            you need, not a maze of<br />
            platform settings.
          </h2>

          {/* 2-Column Copy for Buyers & Professionals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#0D1C27] mb-1.5">
                For buyers
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Search by need, category, capability, location and availability;
                compare and shortlist.
              </p>
            </div>

            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#0D1C27] mb-1.5">
                For professionals
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Publish capabilities and availability so suitable demand can find
                you.
              </p>
            </div>
          </div>

          {/* Subtitle / Disclaimer */}
          <p className="text-xs text-[#718796] leading-relaxed max-w-lg">
            AI may translate your need into skills and categories and explain
            matching factors. It never makes the final selection.
          </p>
        </div>

        {/* Right Column: Visual kf1.png (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <Image
            src="/images/key-features/kf1.png"
            alt="Discovering the right professional expertise through governed marketplace matching"
            width={682}
            height={442}
            className="w-full h-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
}
