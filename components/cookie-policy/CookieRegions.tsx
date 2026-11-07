"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function CookieRegions() {
  const [selectedRegion, setSelectedRegion] = useState("Region A");

  return (
    <section id="regions" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: cp9.png Image (5 cols) */}
        <div className="lg:col-span-5 relative flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-md aspect-[520/340]">
            <Image
              src="/images/Cookie-Policy/cp9.png"
              alt="Modern home exterior representing jurisdiction choices"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Column: Content (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center">
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono mb-2">
            — REGIONAL NOTES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12] mb-4">
            Choices can depend{" "}
            <span className="text-[#0B6657]">on where you are.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mb-6 max-w-xl">
            Available choices depend on the applicable privacy and legal configuration for your context.
          </p>

          {/* Region Tabs */}
          <div className="inline-flex items-center p-1 rounded-xl bg-gray-200/60 mb-4">
            {["Region A", "Region B", "Not sure"].map((region) => {
              const isActive = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-white text-[#0D1C27] shadow-xs"
                      : "text-[#5A6A78] hover:text-[#0D1C27]"
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>

          {/* Region Status Callout */}
          <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-4 sm:p-4.5 max-w-xl">
            <p className="text-xs sm:text-[13px] text-[#0D1C27] leading-relaxed">
              In {selectedRegion}, [source-defined choices] apply to [Category B] and [Category C].
            </p>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Mobile Image: cp25.png on top */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/200] mb-5">
          <Image
            src="/images/Cookie-Policy/cp25.png"
            alt="Modern home exterior representing jurisdiction choices"
            fill
            className="object-cover"
          />
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-4">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — REGIONAL NOTES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Choices can depend{" "}
            <span className="text-[#0B6657]">on where you are.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed">
            Available choices depend on the applicable privacy and legal configuration for your context.
          </p>
        </div>

        {/* Region Tabs */}
        <div className="inline-flex items-center p-1 rounded-xl bg-gray-200/60 mb-3.5">
          {["Region A", "Region B", "Not sure"].map((region) => {
            const isActive = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-white text-[#0D1C27] shadow-xs"
                    : "text-[#5A6A78] hover:text-[#0D1C27]"
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>

        {/* Region Status Callout */}
        <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-3.5">
          <p className="text-xs text-[#0D1C27] leading-relaxed">
            In [{selectedRegion}], [source-defined choices] apply to [Category B] and [Category C].
          </p>
        </div>
      </div>
    </section>
  );
}
