"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

export default function CookieHero() {
  const [toggleB, setToggleB] = useState(false);
  const [toggleC, setToggleC] = useState(false);

  return (
    <section className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 sm:py-12 lg:py-16 overflow-hidden border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Content */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center">
          {/* Label */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
              — LEGAL
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D1C27] mb-5 leading-[1.08]">
            Cookie Policy
          </h1>

          {/* Subtitle */}
          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-4 max-w-2xl">
            This Cookie Policy explains how ZoikoRum uses cookies and similar technologies reflected in our current approved technology registry, and where applicable how you can manage your choices.
          </p>

          <p className="text-xs sm:text-sm text-[#7A8B99] leading-relaxed mb-6 max-w-2xl">
            For broader information about how personal data is handled, see our{" "}
            <Link href="/privacy-policy" className="text-[#0B6657] font-semibold underline hover:text-[#084e42]">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy-center" className="text-[#0B6657] font-semibold underline hover:text-[#084e42]">
              Privacy Center
            </Link>
            .
          </p>

          {/* Metadata Cards Grid */}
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
                APPLIES TO
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#0D1C27] mt-1 truncate">
                [Surface - region]
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0B6657] text-white text-xs sm:text-sm font-semibold hover:bg-[#084e42] transition-colors shadow-sm"
            >
              Cookie settings
            </button>

            <a
              href="#inventory"
              className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-white border border-gray-300 text-xs sm:text-sm font-semibold text-[#0D1C27] hover:bg-gray-50 transition-colors shadow-sm"
            >
              See the technologies
            </a>

            <Link
              href="/privacy-center"
              className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-transparent text-xs sm:text-sm font-semibold text-[#0D1C27] hover:text-[#0B6657] transition-colors gap-1.5"
            >
              <span>Privacy Center</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: cp1.png Image with interactive Cookie settings modal card */}
        <div className="lg:col-span-5 relative flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-lg aspect-[487/580]">
            <Image
              src="/images/Cookie-Policy/cp1.png"
              alt="Person working on laptop reviewing cookie settings"
              fill
              className="object-cover"
              priority
            />

            {/* Floating Interactive Cookie Settings Card */}
            <div className="absolute left-4 sm:left-6 right-4 sm:right-6 bottom-6 sm:bottom-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-white/70 max-w-[340px]">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-100">
                <span className="text-xs font-bold text-[#0D1C27]">
                  Cookie settings
                </span>
                <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider">
                  EXAMPLE — FROM CONSENT SERVICE
                </span>
              </div>

              {/* Category A: Always Active */}
              <div className="flex items-start justify-between gap-2 py-2 border-b border-gray-100">
                <div className="pr-2">
                  <div className="text-[11px] font-bold text-[#0D1C27]">
                    [Source-defined category A]
                  </div>
                  <p className="text-[10px] text-[#7A8B99] leading-tight mt-0.5">
                    Required for the service — source rationale shown.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-[10px] font-medium text-[#5A6A78] shrink-0">
                  <Lock className="w-3 h-3 text-[#0B6657]" />
                  <span>Always active</span>
                </div>
              </div>

              {/* Category B: Toggle */}
              <div className="flex items-center justify-between gap-2 py-2 border-b border-gray-100">
                <div>
                  <div className="text-[11px] font-bold text-[#0D1C27]">
                    [Source-defined category B]
                  </div>
                  <p className="text-[10px] text-[#7A8B99]">
                    [Approved purpose summary]
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setToggleB(!toggleB)}
                  className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                    toggleB ? "bg-[#0B6657]" : "bg-gray-200"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                      toggleB ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Category C: Toggle */}
              <div className="flex items-center justify-between gap-2 py-2 border-b border-gray-100 mb-3">
                <div>
                  <div className="text-[11px] font-bold text-[#0D1C27]">
                    [Source-defined category C]
                  </div>
                  <p className="text-[10px] text-[#7A8B99]">
                    [Approved purpose summary]
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setToggleC(!toggleC)}
                  className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                    toggleC ? "bg-[#0B6657]" : "bg-gray-200"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                      toggleC ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Save choices button */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[9px] text-gray-400 leading-tight max-w-[130px]">
                  Your current choices — from the consent service.
                </span>
                <button
                  type="button"
                  className="px-3.5 py-1.5 rounded-lg bg-[#0D1C27] hover:bg-black text-white text-[11px] font-semibold transition-colors shadow-xs"
                >
                  Save choices
                </button>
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
          <span className="text-[#0D1C27] font-medium">Cookie Policy</span>
        </div>

        {/* Tag / Category */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[#0B6657] font-semibold text-xs tracking-wider uppercase font-mono">
            — LEGAL
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold tracking-tight text-[#0D1C27] mb-3 leading-tight">
          Cookie Policy
        </h1>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-[13px] leading-relaxed mb-3">
          This Cookie Policy explains how ZoikoRum uses cookies and similar technologies reflected in our current approved technology registry, and where applicable how you can manage your choices.
        </p>

        <p className="text-xs text-[#7A8B99] leading-relaxed mb-5">
          For broader information about how personal data is handled, see our{" "}
          <Link href="/privacy-policy" className="text-[#0B6657] font-semibold underline hover:text-[#084e42]">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy-center" className="text-[#0B6657] font-semibold underline hover:text-[#084e42]">
            Privacy Center
          </Link>
          .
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
              APPLIES TO
            </span>
            <span className="text-[9px] font-semibold text-[#0D1C27] leading-tight">
              [Surface - region]
            </span>
          </div>
        </div>

        {/* Full-width Buttons */}
        <div className="flex flex-col gap-2.5 mb-3">
          <button
            type="button"
            className="w-full py-3 rounded-xl bg-[#0B6657] text-white text-xs sm:text-sm font-semibold hover:bg-[#084e42] transition-colors shadow-sm text-center"
          >
            Cookie settings
          </button>

          <a
            href="#inventory"
            className="w-full py-3 rounded-xl bg-white border border-gray-300 text-xs sm:text-sm font-semibold text-[#0D1C27] hover:bg-gray-50 transition-colors shadow-xs text-center block"
          >
            See the technologies
          </a>
        </div>

        {/* Privacy Center link */}
        <div className="mb-6">
          <Link
            href="/privacy-center"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1C27] hover:text-[#0B6657]"
          >
            <span>Privacy Center</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0B6657]" />
          </Link>
        </div>

        {/* Mobile Image: cp17.png */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/240] mb-4">
          <Image
            src="/images/Cookie-Policy/cp17.png"
            alt="Person working on laptop"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Cookie Settings Card Below Image */}
        <div className="w-full bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-200/90">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-gray-100">
            <span className="text-xs font-bold text-[#0D1C27]">
              Cookie settings
            </span>
            <span className="text-[8px] font-mono text-gray-400 uppercase tracking-wider">
              EXAMPLE · FROM CONSENT SERVICE
            </span>
          </div>

          {/* Row 1: Category A */}
          <div className="flex items-start justify-between gap-2 py-2 border-b border-gray-100">
            <div className="pr-2">
              <div className="text-[11px] font-bold text-[#0D1C27]">
                [Source-defined category A]
              </div>
              <p className="text-[10px] text-[#7A8B99] leading-tight mt-0.5">
                Required for the service — source rationale shown
              </p>
            </div>
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gray-100 text-[9px] font-medium text-[#5A6A78] shrink-0">
              <Lock className="w-2.5 h-2.5 text-[#0B6657]" />
              <span>Always active</span>
            </div>
          </div>

          {/* Row 2: Category B */}
          <div className="flex items-center justify-between gap-2 py-2 border-b border-gray-100">
            <div>
              <div className="text-[11px] font-bold text-[#0D1C27]">
                [Source-defined category B]
              </div>
              <p className="text-[10px] text-[#7A8B99]">
                [Approved purpose summary]
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setToggleB(!toggleB)}
                className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                  toggleB ? "bg-[#0B6657]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform ${
                    toggleB ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
              <span className="text-[10px] text-[#7A8B99] w-5 text-right">
                {toggleB ? "On" : "Off"}
              </span>
            </div>
          </div>

          {/* Row 3: Category C */}
          <div className="flex items-center justify-between gap-2 py-2 border-b border-gray-100 mb-3">
            <div>
              <div className="text-[11px] font-bold text-[#0D1C27]">
                [Source-defined category C]
              </div>
              <p className="text-[10px] text-[#7A8B99]">
                [Approved purpose summary]
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setToggleC(!toggleC)}
                className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                  toggleC ? "bg-[#0B6657]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform ${
                    toggleC ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
              <span className="text-[10px] text-[#7A8B99] w-5 text-right">
                {toggleC ? "On" : "Off"}
              </span>
            </div>
          </div>

          {/* Footer note & save button */}
          <div className="flex flex-col gap-2 pt-1">
            <span className="text-[9px] text-gray-400">
              Your current choices — from the consent service.
            </span>
            <button
              type="button"
              className="w-full py-2 rounded-lg bg-[#0D1C27] hover:bg-black text-white text-[11px] font-semibold transition-colors text-center"
            >
              Save choices
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
