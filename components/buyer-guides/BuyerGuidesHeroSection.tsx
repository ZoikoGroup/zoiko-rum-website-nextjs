"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function BuyerGuidesHeroSection() {
  return (
    <section
      id="buyer-guides-hero"
      className="w-full bg-[#0D1A1E] py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Breadcrumb, Heading, Summary & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium"
          >
            <Link
              href="/"
              className="text-[#4ED4A4] hover:text-[#62E2B4] transition-colors"
            >
              Home
            </Link>
            <span className="text-white/40" aria-hidden="true">
              /
            </span>
            <Link
              href="/for-buyers"
              className="text-[#4ED4A4] hover:text-[#62E2B4] transition-colors"
            >
              For Buyers
            </Link>
            <span className="text-white/40" aria-hidden="true">
              /
            </span>
            <span className="text-[#4ED4A4]">Buyer Guides</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-tight text-white leading-[1.04]">
            Buyer Guides
          </h1>

          <p className="text-lg sm:text-xl lg:text-[22px] text-white/95 leading-snug max-w-xl font-medium">
            Learn how to choose professional expertise and plan engagements with
            greater clarity.
          </p>

          <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
            Explore how to define your needs, review professional information,
            compare proposals and understand engagement considerations.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] hover:bg-[#62E2B4] px-6 py-3 text-xs sm:text-sm font-semibold text-[#071614] transition-colors"
            >
              Find Expertise
            </Link>

            <Link
              href="/proposals/new"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.03] hover:border-white/50 hover:bg-white/[0.08] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              Request Proposals
            </Link>
          </div>
        </div>

        {/* Right Column: Dual Staggered Rounded Images */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-5 items-end">
          <div className="col-span-7">
            <div className="relative w-full aspect-[3/4.1] rounded-3xl overflow-hidden bg-[#142220] border border-white/10 shadow-[0_16px_36px_#00000055]">
              <Image
                src="/images/buyer-guides/1.png"
                alt="Buyer reviewing engagement notes and planning project requirements"
                fill
                sizes="(max-width: 1024px) 58vw, 29vw"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          <div className="col-span-5">
            <div className="relative w-full aspect-[3/3.4] rounded-3xl overflow-hidden bg-[#142220] border border-white/10 shadow-[0_16px_36px_#00000055]">
              <Image
                src="/images/buyer-guides/2.png"
                alt="Professional reviewing reference documents at a desk"
                fill
                sizes="(max-width: 1024px) 42vw, 21vw"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
