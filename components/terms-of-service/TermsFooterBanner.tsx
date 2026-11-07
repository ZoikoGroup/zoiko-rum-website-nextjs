"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function TermsFooterBanner() {
  return (
    <section className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-10 lg:px-16 xl:px-20 pb-12 sm:pb-16 lg:pb-24">
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-6">
        {/* Desktop Large Image Banner with Dark Overlay (hidden on mobile) */}
        <div className="hidden lg:flex relative w-full rounded-3xl overflow-hidden shadow-md aspect-[1280/521] min-h-[380px] sm:min-h-[440px] items-center">
          <Image
            src="/images/Terms-of-Service/tos18.png"
            alt="Know which terms apply — and where they come from"
            fill
            className="object-cover"
          />

          {/* Dark Overlay with Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-10 z-10">
            {/* Tag */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-300 text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
                — LEGAL
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-8 max-w-xl leading-[1.12]">
              Know which terms apply —{" "}
              <span className="text-[#80E5BA]">and where they come from.</span>
            </h2>

            {/* 3 Dark Frosted Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl">
              <a
                href="#section-1"
                className="bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-4.5 transition-all group flex flex-col justify-between"
              >
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  APPLICABILITY
                </span>
                <div className="flex items-center justify-between text-xs sm:text-[13px] font-semibold text-white">
                  <span>Check what governs</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 transition-transform group-hover:translate-x-1" />
                </div>
              </a>

              <Link
                href="/privacy-policy"
                className="bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-4.5 transition-all group flex flex-col justify-between"
              >
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  PRIVACY
                </span>
                <div className="flex items-center justify-between text-xs sm:text-[13px] font-semibold text-white">
                  <span>Privacy Policy</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>

              <Link
                href="/legal-regulatory-notices"
                className="bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-4.5 transition-all group flex flex-col justify-between"
              >
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  CONTACT
                </span>
                <div className="flex items-center justify-between text-xs sm:text-[13px] font-semibold text-white">
                  <span>Legal &amp; Regulatory Notices</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Banner: tos36.png portrait orientation (visible on mobile only) */}
        <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-md aspect-[350/520] min-h-[460px] items-center">
          <Image
            src="/images/Terms-of-Service/tos36.png"
            alt="Know which terms apply mobile banner"
            fill
            className="object-cover"
          />

          {/* Dark Overlay with Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/30 flex flex-col justify-end p-5 z-10">
            {/* Tag */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-gray-300 text-[11px] font-semibold tracking-wider uppercase font-mono">
                — LEGAL
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl font-bold tracking-tight text-white mb-5 leading-tight">
              Know which terms apply —{" "}
              <span className="text-[#80E5BA]">and where they come from.</span>
            </h2>

            {/* 3 Dark Frosted Action Cards */}
            <div className="flex flex-col gap-2.5 w-full">
              <a
                href="#section-1"
                className="bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 rounded-xl p-3.5 transition-all flex flex-col"
              >
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mb-0.5">
                  APPLICABILITY
                </span>
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span>Check what governs</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300" />
                </div>
              </a>

              <Link
                href="/privacy-policy"
                className="bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 rounded-xl p-3.5 transition-all flex flex-col"
              >
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mb-0.5">
                  PRIVACY
                </span>
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span>Privacy Policy</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300" />
                </div>
              </Link>

              <Link
                href="/legal-regulatory-notices"
                className="bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 rounded-xl p-3.5 transition-all flex flex-col"
              >
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mb-0.5">
                  CONTACT
                </span>
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span>Legal &amp; Regulatory Notices</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Notice Disclaimer Bar */}
        <div className="w-full bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-6 shadow-xs">
          <span className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block mb-1.5">
            NOTICE
          </span>
          <p className="text-xs text-[#5A6A78] leading-relaxed">
            This page presents the structure of ZoikoRum&apos;s standard Terms of Service. Operative clauses appear only as Legal-approved text from the Legal Registry; summaries here never override an executed agreement, engagement-specific terms or the applicable governing documents. Terms remain publicly accessible with no sign-up required.
          </p>
        </div>
      </div>
    </section>
  );
}
