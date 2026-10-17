"use client";

import React from "react";
import Image from "next/image";

export default function TwoWaysForwardYourContextKept() {
  return (
    <section
      id="need-help"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              NEED HELP CHOOSING?
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Two ways forward,{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              your context kept.
            </span>
          </h1>
        </div>

        {/* 2 CTA Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch w-full">
          {/* Left Card: Light Theme */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col sm:flex-row items-stretch">
            {/* Image Container Left */}
            <div className="relative w-full sm:w-2/5 min-h-[220px] sm:min-h-[280px] bg-neutral-200">
              <Image
                src="/images/browse/25.png"
                alt="Browse services workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Card Content Right */}
            <div className="p-8 sm:p-10 flex flex-col justify-between w-full sm:w-3/5 gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#1A1A1A] leading-snug">
                  Know the work, not the label?
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  Browse Services by outcome or discipline and see where each
                  service fits.
                </p>
              </div>

              <div>
                <a
                  href="#category-detail"
                  className="inline-block bg-[#0B0F17] hover:bg-[#1F2937] text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-xs"
                >
                  Browse Services
                </a>
              </div>
            </div>
          </div>

          {/* Right Card: Dark Theme */}
          <div className="bg-[#0B0F17] rounded-3xl border border-[#1F2937] shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col sm:flex-row items-stretch">
            {/* Image Container Left */}
            <div className="relative w-full sm:w-2/5 min-h-[220px] sm:min-h-[280px] bg-neutral-800">
              <Image
                src="/images/browse/26.png"
                alt="Post a requirement workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Card Content Right */}
            <div className="p-8 sm:p-10 flex flex-col justify-between w-full sm:w-3/5 gap-6 text-white">
              <div className="flex flex-col gap-3">
                <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
                  Not sure where your need fits?
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  Describe it in plain language. Your search &ldquo;your
                  need&rdquo; stays with the requirement.
                </p>
              </div>

              <div>
                <a
                  href="#"
                  className="inline-block bg-white hover:bg-neutral-100 text-[#0B0F17] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-xs"
                >
                  Post a Requirement
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
