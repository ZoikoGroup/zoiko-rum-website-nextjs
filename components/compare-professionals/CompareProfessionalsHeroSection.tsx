"use client";

import React from "react";
import Link from "next/link";

export default function CompareProfessionalsHeroSection() {
  return (
    <section
      id="compare-professionals-hero"
      className="w-full bg-[#091514] py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Breadcrumb & Display Heading */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium"
          >
            <Link
              href="/"
              className="text-[#4ED4A4] hover:text-white transition-colors"
            >
              Home
            </Link>
            <span className="text-[#4ED4A4]" aria-hidden="true">
              /
            </span>
            <Link
              href="/for-buyers"
              className="text-[#4ED4A4] hover:text-white transition-colors"
            >
              For Buyers
            </Link>
            <span className="text-[#4ED4A4]" aria-hidden="true">
              /
            </span>
            <span className="text-[#4ED4A4]">Compare Professionals</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-tight text-white leading-[1.05]">
            Compare
            <br />
            Professionals
          </h1>
        </div>

        {/* Right Column: Summary, Disclaimer & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5">
          <p className="text-lg sm:text-xl lg:text-[22px] font-normal text-white leading-snug max-w-xl">
            Review available information about selected professionals side by
            side to help decide what to explore next.
          </p>

          <p className="text-xs sm:text-sm text-white/45 leading-relaxed max-w-lg font-normal">
            Independent professionals provide the services. Profile details and
            checks have a defined scope and don&apos;t guarantee fit.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/professionals"
              className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] px-6 py-3 text-sm font-semibold text-[#071614] hover:bg-[#62E2B4] transition-colors"
            >
              Add professionals
            </Link>

            <Link
              href="#how-to-compare"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-white/45 hover:bg-white/[0.07] transition-colors"
            >
              How to compare
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
