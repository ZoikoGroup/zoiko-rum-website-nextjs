"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DisclaimerCTA() {
  return (
    <section className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-6 max-w-7xl w-full mx-auto">
        {/* Banner with Background Image pd19.png & Overlaid Glassmorphism Cards */}
        <div className="relative w-full rounded-3xl overflow-hidden min-h-[500px] flex flex-col justify-end p-10 lg:p-12 shadow-xl bg-gray-900">
          <Image
            src="/images/Professional-Disclaimer/pd19.png"
            alt="Collaborative professional engagement"
            fill
            className="object-cover opacity-80"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-start max-w-3xl">
            <span className="text-teal-300 font-mono text-xs font-semibold uppercase tracking-wider block mb-3">
              — PROFESSIONAL DISCLAIMER
            </span>

            <h2 className="text-5xl lg:text-6xl font-bold tracking-tight text-white mb-8 leading-[1.08]">
              Clear roles.
              <br />
              <span className="text-[#5EEAD4]">Better decisions.</span>
            </h2>

            {/* 3 Glassmorphism Action Cards */}
            <div className="grid grid-cols-3 gap-3.5 w-full max-w-2xl">
              <Link
                href="/find-professionals"
                className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-4 transition-all group"
              >
                <span className="text-[9px] font-mono font-bold text-gray-300 uppercase tracking-wider block mb-1.5">
                  DISCOVER
                </span>
                <div className="flex items-center justify-between text-white text-xs sm:text-[13px] font-bold group-hover:text-teal-300 transition-colors">
                  <span>Find Professionals</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/verification"
                className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-4 transition-all group"
              >
                <span className="text-[9px] font-mono font-bold text-gray-300 uppercase tracking-wider block mb-1.5">
                  TRUST
                </span>
                <div className="flex items-center justify-between text-white text-xs sm:text-[13px] font-bold group-hover:text-teal-300 transition-colors">
                  <span>Professional Verification</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/terms-of-service"
                className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-4 transition-all group"
              >
                <span className="text-[9px] font-mono font-bold text-gray-300 uppercase tracking-wider block mb-1.5">
                  LEGAL
                </span>
                <div className="flex items-center justify-between text-white text-xs sm:text-[13px] font-bold group-hover:text-teal-300 transition-colors">
                  <span>Terms of Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer Notice Container Below */}
        <div className="w-full bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-xs">
          <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block mb-1.5">
            DISCLAIMER
          </span>
          <p className="text-[11px] sm:text-xs text-[#5A6A78] leading-relaxed">
            ZoikoRum provides marketplace and professional engagement infrastructure; independent professionals or firms provide the underlying professional services, subject to applicable engagement terms. ZoikoRum does not provide legal, accounting, tax, investment or other regulated professional advice. Verification describes defined checks and does not guarantee suitability, performance or outcomes. Buyers remain responsible for assessing suitability; professionals remain responsible for their services. Capabilities can differ by jurisdiction.
          </p>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Banner with Background Image pd19.png */}
        <div className="relative w-full rounded-3xl overflow-hidden min-h-[460px] flex flex-col justify-end p-5 shadow-lg bg-gray-900 mb-5">
          <Image
            src="/images/Professional-Disclaimer/pd19.png"
            alt="Collaborative professional engagement"
            fill
            className="object-cover opacity-80"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-start w-full">
            <span className="text-teal-300 font-mono text-[10px] font-semibold uppercase tracking-wider block mb-2">
              — PROFESSIONAL DISCLAIMER
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-white mb-6 leading-tight">
              Clear roles.
              <br />
              <span className="text-[#5EEAD4]">Better decisions.</span>
            </h2>

            {/* 3 Stacked Glassmorphism Cards */}
            <div className="flex flex-col gap-2.5 w-full">
              <Link
                href="/find-professionals"
                className="bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 transition-all block"
              >
                <span className="text-[8px] font-mono font-bold text-gray-300 uppercase tracking-wider block mb-0.5">
                  DISCOVER
                </span>
                <div className="flex items-center justify-between text-white text-xs font-bold">
                  <span>Find Professionals</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-300" />
                </div>
              </Link>

              <Link
                href="/verification"
                className="bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 transition-all block"
              >
                <span className="text-[8px] font-mono font-bold text-gray-300 uppercase tracking-wider block mb-0.5">
                  TRUST
                </span>
                <div className="flex items-center justify-between text-white text-xs font-bold">
                  <span>Professional Verification</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-300" />
                </div>
              </Link>

              <Link
                href="/terms-of-service"
                className="bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 transition-all block"
              >
                <span className="text-[8px] font-mono font-bold text-gray-300 uppercase tracking-wider block mb-0.5">
                  LEGAL
                </span>
                <div className="flex items-center justify-between text-white text-xs font-bold">
                  <span>Terms of Service</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-300" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Boundary Notice Container Below */}
        <div className="w-full bg-white rounded-2xl border border-gray-200/90 p-4 shadow-2xs">
          <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono block mb-1">
            BOUNDARY
          </span>
          <p className="text-[10px] text-[#5A6A78] leading-relaxed">
            ZoikoRum provides marketplace and professional-engagement infrastructure; independent professionals or firms provide the underlying professional services, subject to applicable engagement terms. ZoikoRum does not provide legal, accounting, tax, investment or other regulated professional advice. Verification describes defined checks and does not guarantee suitability, performance or outcomes. Buyers remain responsible for assessing suitability; professionals remain responsible for their services. Capabilities can differ by jurisdiction.
          </p>
        </div>
      </div>
    </section>
  );
}
