"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

export default function DisclaimerVerification() {
  return (
    <section
      id="verification"
      className="relative w-full bg-white text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Visual with pd6.png (6 cols) */}
        <div className="col-span-6 relative flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-md aspect-[480/340] bg-gray-100">
            <Image
              src="/images/Professional-Disclaimer/pd6.png"
              alt="Professional working in coffee shop"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Column: Content & Bullet Points (6 cols) */}
        <div className="col-span-6 flex flex-col items-start justify-center">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono mb-2">
            — VERIFICATION SEMANTICS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12] mb-4">
            Checks,{" "}
            <span className="text-[#0B6657]">not guarantees.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mb-6 max-w-xl">
            Verification describes the defined checks that were completed, their scope and currentness. It helps you decide — it never certifies quality, suitability or a result.
          </p>

          {/* 3 Bullet Points */}
          <div className="flex flex-col gap-3 mb-8 w-full max-w-xl">
            <div className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Shows what was checked, for which scope and jurisdiction.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Reviews are historical platform signals — not predictions.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                External authorities own licence and standing data where applicable.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <Link
            href="/verification"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#0D1C27] text-white text-xs font-semibold hover:bg-black transition-colors shadow-xs"
          >
            Professional Verification
          </Link>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Mobile Image: pd25.png on top */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/210] mb-5 bg-gray-100">
          <Image
            src="/images/Professional-Disclaimer/pd25.png"
            alt="Individual reviewing verification credentials"
            fill
            className="object-cover"
          />
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-4">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — VERIFICATION SEMANTICS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Checks,{" "}
            <span className="text-[#0B6657]">not guarantees.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed mt-1">
            Verification describes the defined checks that were completed, their scope and currentness. It helps you decide — it never certifies quality, suitability or a result.
          </p>
        </div>

        {/* 3 Bullet Points */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex items-start gap-2.5">
            <Check className="w-3.5 h-3.5 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5A6A78] leading-relaxed">
              Shows what was checked, for which scope and jurisdiction.
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <Check className="w-3.5 h-3.5 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5A6A78] leading-relaxed">
              Reviews are historical platform signals — not predictions.
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <Check className="w-3.5 h-3.5 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5A6A78] leading-relaxed">
              External authorities own licence and standing data where applicable.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <Link
          href="/verification"
          className="w-full py-3 rounded-xl bg-[#0D1C27] text-white text-xs font-semibold text-center block shadow-xs"
        >
          Professional Verification
        </Link>
      </div>
    </section>
  );
}
