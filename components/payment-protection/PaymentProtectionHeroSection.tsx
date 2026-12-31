"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function PaymentProtectionHeroSection() {
  return (
    <section
      id="payment-protection-hero"
      className="w-full bg-[#0F1D26] py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Breadcrumb, Heading, Summary, Notice & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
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
            <span className="text-[#4ED4A4]">Payment Protection</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-tight text-white leading-[1.06]">
            Payment Protection
          </h1>

          <p className="text-lg sm:text-xl lg:text-[21px] text-white/85 leading-relaxed max-w-xl font-normal">
            Understand the payment arrangements, milestone decisions and support
            routes that may apply when engaging independent professionals.
          </p>

          <div className="w-full max-w-xl rounded-2xl bg-[#102623] border border-[#2C6E5B]/55 px-5 py-4">
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              Available payment features and protections depend on the
              engagement, location, payment method and applicable terms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] px-6 py-3 text-sm font-semibold text-[#071614] hover:bg-[#62E2B4] transition-colors"
            >
              How It Works
            </Link>

            <Link
              href="/terms/payments"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white hover:border-white/50 hover:bg-white/[0.08] transition-colors"
            >
              Review Payment Terms
            </Link>
          </div>
        </div>

        {/* Right Column: Rounded Feature Image */}
        <div className="lg:col-span-6">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/11.5] rounded-[28px] overflow-hidden bg-[#142220] border border-white/10 shadow-[0_14px_36px_#00000059]">
            <Image
              src="/images/payment-protection/1.png"
              alt="Contract agreement and reference book being reviewed at a wooden desk"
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
