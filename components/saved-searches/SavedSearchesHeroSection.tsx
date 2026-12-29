"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function SavedSearchesHeroSection() {
  return (
    <section
      id="saved-searches-hero"
      className="w-full bg-[#0F1D26] py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Breadcrumb, Heading, Description & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm font-medium"
          >
            <Link
              href="/"
              className="text-white/65 hover:text-white transition-colors"
            >
              Home
            </Link>
            <span className="text-white/40" aria-hidden="true">
              /
            </span>
            <span className="text-[#4ED4A4]">Saved Searches</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight text-white leading-[1.06]">
            Saved Searches
          </h1>

          <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl font-normal">
            Save search criteria and run them again to see current matching
            results.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/firms"
              className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] px-6 py-3 text-sm font-semibold text-[#071614] hover:bg-[#62E2B4] transition-colors"
            >
              Browse Firms
            </Link>

            <Link
              href="#how-saving-works"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:border-white/50 hover:bg-white/[0.08] transition-colors"
            >
              How saving works
            </Link>
          </div>
        </div>

        {/* Right Column: Rounded Feature Image */}
        <div className="lg:col-span-6">
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9.5] rounded-[28px] overflow-hidden bg-[#122220] border border-white/10 shadow-[0_12px_32px_#00000055]">
            <Image
              src="/images/saved-searches/1.png"
              alt="Desk setup with laptops, folders, and notes used for reviewing saved searches"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
