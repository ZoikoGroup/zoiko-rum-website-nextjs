"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DisclaimerHero() {
  return (
    <section className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 overflow-hidden border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Content (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center">
          {/* Label */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
              — LEGAL
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D1C27] mb-5 leading-[1.08]">
            Professional
            <br />
            Disclaimer
          </h1>

          {/* Subtitle */}
          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
            ZoikoRum provides marketplace and professional-engagement infrastructure; independent professionals or firms provide the underlying professional services. ZoikoRum does not itself provide legal, accounting, tax, investment or other regulated professional advice.
          </p>

          {/* 5-Column Metadata Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 w-full max-w-2xl mb-8">
            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                VERSION
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#0D1C27] mt-1 truncate">
                [Version ID]
              </span>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                EFFECTIVE
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#0D1C27] mt-1">
                [Effective date]
              </span>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                PUBLISHED
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#0D1C27] mt-1">
                [Published date]
              </span>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                STATUS
              </span>
              <div className="mt-1">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#E3F6EC] text-[#0B6657] border border-[#BCE8D3]">
                  CURRENT
                </span>
              </div>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between col-span-2 sm:col-span-1">
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                OWNER
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#0D1C27] mt-1 truncate">
                Legal
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#who-owns-what"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0B6657] text-white text-xs sm:text-sm font-semibold hover:bg-[#084e42] transition-colors shadow-sm gap-1.5"
            >
              <span>Who does what</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#verification"
              className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-white border border-gray-300 text-xs sm:text-sm font-semibold text-[#0D1C27] hover:bg-gray-50 transition-colors shadow-sm"
            >
              What &ldquo;verified&rdquo; means
            </a>

            <Link
              href="/terms-of-service"
              className="inline-flex items-center justify-center px-4 py-3 rounded-full bg-transparent text-xs sm:text-sm font-semibold text-[#0D1C27] hover:text-[#0B6657] transition-colors gap-1.5"
            >
              <span>Terms of Service</span>
              <ArrowRight className="w-4 h-4 text-[#0B6657]" />
            </Link>
          </div>
        </div>

        {/* Right Column: Platform Relationship Diagram (5 cols) */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center w-full">
          {/* Top Card: Platform (ZoikoRum) */}
          <div className="w-[210px] bg-white rounded-2xl border border-gray-200/90 shadow-md overflow-hidden z-10 flex flex-col">
            <div className="relative w-full aspect-[210/110] bg-gray-100 overflow-hidden">
              <Image
                src="/images/Professional-Disclaimer/pd1.png"
                alt="Person using laptop for marketplace platform"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="p-3">
              <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block">
                PLATFORM
              </span>
              <h3 className="text-xs font-bold text-[#0D1C27] mt-0.5">
                ZoikoRum
              </h3>
              <p className="text-[10px] text-[#5A6A78] leading-tight mt-0.5">
                Marketplace &amp; engagement infrastructure
              </p>
            </div>
          </div>

          {/* Branching SVG Lines */}
          <div className="w-full max-w-[420px] h-10 relative -my-1 pointer-events-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 420 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 210 0 L 210 16 L 105 40"
                stroke="#0B6657"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 210 0 L 210 16 L 315 40"
                stroke="#0B6657"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Lower Two Cards Grid: Provider & Buyer */}
          <div className="relative grid grid-cols-2 gap-4 w-full max-w-[440px] items-start">
            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-8 border-t-2 border-dotted border-gray-300 z-0 pointer-events-none" />

            {/* Provider Card (Left) */}
            <div className="flex flex-col gap-2 z-10">
              <div className="bg-white rounded-2xl border border-gray-200/90 shadow-md overflow-hidden flex flex-col">
                <div className="relative w-full aspect-[200/120] bg-gray-100 overflow-hidden">
                  <Image
                    src="/images/Professional-Disclaimer/pd2.png"
                    alt="Independent professional team"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block">
                    PROVIDER
                  </span>
                  <h3 className="text-xs font-bold text-[#0D1C27] mt-0.5">
                    Professional / firm
                  </h3>
                  <p className="text-[10px] text-[#5A6A78] leading-tight mt-0.5">
                    Provides the underlying service
                  </p>
                </div>
              </div>

              {/* Provider Role Box */}
              <div className="bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-2.5 shadow-2xs">
                <span className="text-[8px] font-bold text-[#0B6657] font-mono tracking-wider block mb-0.5">
                  ROLE:
                </span>
                <p className="text-[8.5px] text-[#0B6657] font-mono leading-tight uppercase font-medium">
                  MARKETPLACE, VERIFICATION, CONTRACTING, GOVERNANCE, PAYMENT-WORKFLOW AND ENGAGEMENT-RECORD INFRASTRUCTURE.
                </p>
              </div>
            </div>

            {/* Buyer Card (Right) */}
            <div className="flex flex-col gap-2 z-10">
              <div className="bg-white rounded-2xl border border-gray-200/90 shadow-md overflow-hidden flex flex-col">
                <div className="relative w-full aspect-[200/120] bg-gray-100 overflow-hidden">
                  <Image
                    src="/images/Professional-Disclaimer/pd3.png"
                    alt="Buyer reviewing proposal"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block">
                    DECISION-MAKER
                  </span>
                  <h3 className="text-xs font-bold text-[#0D1C27] mt-0.5">
                    Buyer
                  </h3>
                  <p className="text-[10px] text-[#5A6A78] leading-tight mt-0.5">
                    Chooses and assesses suitability
                  </p>
                </div>
              </div>

              {/* Buyer Doesn't Imply Box */}
              <div className="bg-[#FBF0DE] border border-[#F1DCB6] rounded-xl p-2.5 shadow-2xs">
                <span className="text-[8px] font-bold text-[#A26D24] font-mono tracking-wider block mb-0.5">
                  DOESN&apos;T IMPLY:
                </span>
                <p className="text-[8.5px] text-[#A26D24] font-mono leading-tight uppercase font-medium">
                  UNDERLYING PROFESSIONAL ADVISER, UNIVERSAL EMPLOYER, FIDUCIARY OR GUARANTOR OF OUTCOMES.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#5A6A78] mb-3">
          <Link href="/" className="hover:text-[#0D1C27]">Home</Link>
          <span>/</span>
          <Link href="/legal" className="hover:text-[#0D1C27]">Legal</Link>
          <span>/</span>
          <span className="text-[#0D1C27] font-medium">Professional Disclaimer</span>
        </div>

        {/* Tag */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[#0B6657] font-semibold text-xs tracking-wider uppercase font-mono">
            — LEGAL
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold tracking-tight text-[#0D1C27] mb-3 leading-tight">
          Professional
          <br />
          Disclaimer
        </h1>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-[13px] leading-relaxed mb-5">
          ZoikoRum provides marketplace and professional-engagement infrastructure; independent professionals or firms provide the underlying professional services. ZoikoRum does not itself provide legal, accounting, tax, investment or other regulated professional advice.
        </p>

        {/* 5-Column Metadata Box */}
        <div className="bg-white border border-gray-200/90 rounded-xl overflow-hidden mb-5 shadow-xs grid grid-cols-5 text-center divide-x divide-gray-200/80">
          <div className="p-2 flex flex-col justify-between items-center min-h-[64px]">
            <span className="text-[8px] font-semibold text-[#8A9BA8] uppercase tracking-wider block">
              VERSION
            </span>
            <span className="text-[10px] font-semibold text-[#0D1C27] leading-tight break-all">
              [Version ID]
            </span>
          </div>

          <div className="p-2 flex flex-col justify-between items-center min-h-[64px]">
            <span className="text-[8px] font-semibold text-[#8A9BA8] uppercase tracking-wider block">
              EFFECTIVE
            </span>
            <span className="text-[10px] font-semibold text-[#0D1C27] leading-tight">
              [Effective date]
            </span>
          </div>

          <div className="p-2 flex flex-col justify-between items-center min-h-[64px]">
            <span className="text-[8px] font-semibold text-[#8A9BA8] uppercase tracking-wider block">
              PUBLISHED
            </span>
            <span className="text-[10px] font-semibold text-[#0D1C27] leading-tight">
              [Published date]
            </span>
          </div>

          <div className="p-2 flex flex-col justify-between items-center min-h-[64px]">
            <span className="text-[8px] font-semibold text-[#8A9BA8] uppercase tracking-wider block">
              STATUS
            </span>
            <span className="inline-flex items-center px-1 py-0.5 rounded text-[9px] font-bold bg-[#E3F6EC] text-[#0B6657] border border-[#BCE8D3]">
              CURRENT
            </span>
          </div>

          <div className="p-2 flex flex-col justify-between items-center min-h-[64px]">
            <span className="text-[8px] font-semibold text-[#8A9BA8] uppercase tracking-wider block">
              OWNER
            </span>
            <span className="text-[10px] font-semibold text-[#0D1C27] leading-tight">
              Legal
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5 mb-3">
          <a
            href="#who-owns-what"
            className="w-full py-3 rounded-xl bg-[#0B6657] text-white text-xs sm:text-sm font-semibold hover:bg-[#084e42] transition-colors shadow-sm text-center flex items-center justify-center gap-1.5"
          >
            <span>Who does what</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="#verification"
            className="w-full py-3 rounded-xl bg-white border border-gray-300 text-xs sm:text-sm font-semibold text-[#0D1C27] hover:bg-gray-50 transition-colors shadow-xs text-center block"
          >
            What &ldquo;verified&rdquo; means
          </a>
        </div>

        {/* Terms of Service link */}
        <div className="mb-6">
          <Link
            href="/terms-of-service"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1C27] hover:text-[#0B6657]"
          >
            <span>Terms of Service</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0B6657]" />
          </Link>
        </div>

        {/* Mobile Diagram Cards Stacked: pd20, pd21, pd22 */}
        <div className="flex flex-col gap-4">
          {/* Card 1: Platform pd20.png */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden">
            <div className="relative w-full aspect-[350/170] bg-gray-100 overflow-hidden">
              <Image
                src="/images/Professional-Disclaimer/pd20.png"
                alt="Platform infrastructure"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block">
                PLATFORM
              </span>
              <h3 className="text-xs font-bold text-[#0D1C27] mt-0.5">
                ZoikoRum
              </h3>
              <p className="text-[10px] text-[#5A6A78] leading-tight mt-0.5">
                Marketplace &amp; engagement infrastructure
              </p>
            </div>
          </div>

          {/* Card 2: Provider pd21.png */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden">
            <div className="relative w-full aspect-[350/170] bg-gray-100 overflow-hidden">
              <Image
                src="/images/Professional-Disclaimer/pd21.png"
                alt="Professional / firm"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block">
                PROVIDER
              </span>
              <h3 className="text-xs font-bold text-[#0D1C27] mt-0.5">
                Professional / firm
              </h3>
              <p className="text-[10px] text-[#5A6A78] leading-tight mt-0.5">
                Provides the underlying service
              </p>
            </div>
          </div>

          {/* Card 3: Decision Maker pd22.png */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden">
            <div className="relative w-full aspect-[350/170] bg-gray-100 overflow-hidden">
              <Image
                src="/images/Professional-Disclaimer/pd22.png"
                alt="Buyer decision maker"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block">
                DECISION-MAKER
              </span>
              <h3 className="text-xs font-bold text-[#0D1C27] mt-0.5">
                Buyer
              </h3>
              <p className="text-[10px] text-[#5A6A78] leading-tight mt-0.5">
                Chooses and assesses suitability
              </p>
            </div>
          </div>

          {/* Note Box 1: ROLE */}
          <div className="bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-3 shadow-2xs">
            <span className="text-[8px] font-bold text-[#0B6657] font-mono tracking-wider block mb-0.5">
              ROLE:
            </span>
            <p className="text-[8.5px] text-[#0B6657] font-mono leading-tight uppercase font-medium">
              MARKETPLACE, VERIFICATION, CONTRACTING, GOVERNANCE, PAYMENT-WORKFLOW AND ENGAGEMENT-RECORD INFRASTRUCTURE.
            </p>
          </div>

          {/* Note Box 2: DOESN'T IMPLY */}
          <div className="bg-[#FBF0DE] border border-[#F1DCB6] rounded-xl p-3 shadow-2xs">
            <span className="text-[8px] font-bold text-[#A26D24] font-mono tracking-wider block mb-0.5">
              DOESN&apos;T IMPLY:
            </span>
            <p className="text-[8.5px] text-[#A26D24] font-mono leading-tight uppercase font-medium">
              UNDERLYING PROFESSIONAL ADVISER, UNIVERSAL EMPLOYER, FIDUCIARY OR GUARANTOR OF OUTCOMES.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
