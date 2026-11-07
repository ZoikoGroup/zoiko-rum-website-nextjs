"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";

export default function TermsHero() {
  return (
    <section className="relative w-full bg-[#F6F5F2] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-8 sm:py-12 lg:py-16 overflow-hidden border-b border-gray-200/60">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Content */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center">
          {/* Breadcrumb - Mobile Only */}
          <div className="flex lg:hidden items-center gap-1.5 text-xs text-[#5A6A78] mb-4">
            <Link href="/" className="hover:text-[#0D1C27]">Home</Link>
            <span>/</span>
            <Link href="/legal" className="hover:text-[#0D1C27]">Legal</Link>
            <span>/</span>
            <span className="text-[#0D1C27] font-medium">Terms of Service</span>
          </div>

          {/* Label */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
              — LEGAL
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D1C27] mb-4 sm:mb-5 leading-[1.1]">
            Terms of Service
          </h1>

          {/* Subtitle */}
          <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
            Review the current standard terms governing covered ZoikoRum platform use where applicable, together with the account-specific or engagement documents that may also apply.
          </p>

          {/* Alert Notice Box */}
          <div className="w-full bg-[#FBF0DE] border border-[#F1DCB6] rounded-xl p-4 sm:p-4.5 flex items-start gap-3 mb-6 max-w-2xl">
            <AlertTriangle className="w-5 h-5 text-[#C47D1C] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-[13px] text-[#7A4B0E] leading-relaxed">
              If an executed agreement, order, amendment, SOW or other approved document applies, follow the Legal-approved hierarchy language — this page doesn&apos;t decide precedence.
            </p>
          </div>

          {/* Desktop Metadata Cards Grid (hidden on mobile, visible on desktop) */}
          <div className="hidden lg:grid grid-cols-5 gap-3 w-full max-w-2xl mb-8">
            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                VERSION
              </span>
              <span className="text-[13px] font-medium text-[#0D1C27] mt-1 truncate">
                [Version ID]
              </span>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                EFFECTIVE
              </span>
              <span className="text-[13px] font-medium text-[#0D1C27] mt-1">
                [Effective date]
              </span>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                PUBLISHED
              </span>
              <span className="text-[13px] font-medium text-[#0D1C27] mt-1">
                [Published date]
              </span>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                STATUS
              </span>
              <div className="mt-1">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#E3F6EC] text-[#0B6657] border border-[#BCE8D3]">
                  Current
                </span>
              </div>
            </div>

            <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] font-semibold text-[#8A9BA8] uppercase tracking-wider">
                OWNER
              </span>
              <span className="text-[13px] font-semibold text-[#0D1C27] mt-1">
                Legal
              </span>
            </div>
          </div>

          {/* Mobile Metadata Box (visible on mobile only, exact stacked layout) */}
          <div className="flex lg:hidden flex-col w-full bg-white border border-gray-200/90 rounded-2xl overflow-hidden mb-6 shadow-xs divide-y divide-gray-100">
            <div className="grid grid-cols-2 divide-x divide-gray-100 p-4">
              <div className="pr-3">
                <span className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider block">
                  VERSION
                </span>
                <span className="text-xs font-semibold text-[#0D1C27] mt-1 block">
                  [Version ID]
                </span>
              </div>
              <div className="pl-3">
                <span className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider block">
                  EFFECTIVE
                </span>
                <span className="text-xs font-semibold text-[#0D1C27] mt-1 block">
                  [Effective date]
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-gray-100 p-4">
              <div className="pr-3">
                <span className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider block">
                  PUBLISHED
                </span>
                <span className="text-xs font-semibold text-[#0D1C27] mt-1 block">
                  [Published date]
                </span>
              </div>
              <div className="pl-3">
                <span className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider block">
                  STATUS
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#E3F6EC] text-[#0B6657] border border-[#BCE8D3] mt-1">
                  Current
                </span>
              </div>
            </div>

            <div className="p-4">
              <span className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider block">
                OWNER
              </span>
              <span className="text-xs font-semibold text-[#0D1C27] mt-1 block">
                Legal
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <a
              href="#section-1"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl sm:rounded-full bg-[#0B6657] text-white text-xs sm:text-sm font-semibold hover:bg-[#084e42] transition-colors shadow-sm gap-2 text-center"
            >
              <span>Read the terms</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#section-1"
              className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl sm:rounded-full bg-white border border-gray-300 text-xs sm:text-sm font-semibold text-[#0D1C27] hover:bg-gray-50 transition-colors shadow-sm text-center"
            >
              Jump to section
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl sm:rounded-full bg-white border border-gray-300 text-xs sm:text-sm font-semibold text-[#0D1C27] hover:bg-gray-50 transition-colors shadow-sm text-center"
            >
              Print / save
            </button>
          </div>
        </div>

        {/* Right Column: Image with floating card overlay */}
        <div className="lg:col-span-5 relative flex items-center justify-center w-full mt-2 lg:mt-0">
          {/* Desktop Image: tos1.png (hidden on mobile, visible on desktop) */}
          <div className="hidden lg:block relative w-full rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/images/Terms-of-Service/tos1.png"
              alt="Terms of Service review and legal agreement"
              width={515}
              height={540}
              className="w-full h-auto object-cover"
              priority
            />

            {/* Floating Overlay Card on top of desktop image */}
            <div className="absolute left-6 bottom-12 max-w-[280px] sm:max-w-[310px] bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-xl border border-white/60">
              <span className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider block mb-1 font-mono">
                CURRENT STANDARD TERMS
              </span>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm sm:text-base font-bold text-[#0D1C27]">
                  Terms of Service
                </h3>
              </div>
              <div className="flex items-center justify-between gap-2 py-1.5 border-t border-gray-100 mb-2">
                <span className="text-xs text-[#5A6A78] font-mono">[Version ID]</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#E3F6EC] text-[#0B6657] border border-[#BCE8D3]">
                  Current
                </span>
              </div>
              <div className="text-[11px] text-[#7A8B99] flex items-center gap-2 pt-1 border-t border-gray-100">
                <span>Publicly accessible</span>
                <span>•</span>
                <span>No sign-up needed</span>
              </div>
            </div>
          </div>

          {/* Mobile Image: tos19.png (visible on mobile only, hidden on desktop) */}
          <div className="block lg:hidden relative w-full rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/images/Terms-of-Service/tos19.png"
              alt="Terms of Service mobile desk perspective"
              width={350}
              height={380}
              className="w-full h-auto object-cover"
              priority
            />

            {/* Floating Overlay Card on top of mobile image */}
            <div className="absolute left-4 right-4 bottom-4 bg-white/95 backdrop-blur-md rounded-xl p-3.5 shadow-lg border border-white/60">
              <span className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider block mb-0.5 font-mono">
                CURRENT STANDARD TERMS
              </span>
              <h3 className="text-xs font-bold text-[#0D1C27] mb-2">
                Terms of Service
              </h3>
              <div className="flex items-center justify-between gap-2 py-1 border-t border-gray-100 mb-1.5">
                <span className="text-[11px] text-[#5A6A78] font-mono">[Version ID]</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-medium bg-[#E3F6EC] text-[#0B6657] border border-[#BCE8D3]">
                  Current
                </span>
              </div>
              <div className="text-[10px] text-[#7A8B99] flex items-center gap-1.5 pt-1 border-t border-gray-100">
                <span>Publicly accessible</span>
                <span>•</span>
                <span>No sign-up needed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
