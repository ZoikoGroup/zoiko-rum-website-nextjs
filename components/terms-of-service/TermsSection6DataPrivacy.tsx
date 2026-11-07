"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function TermsSection6DataPrivacy() {
  return (
    <div id="section-6" className="flex flex-col gap-5 sm:gap-6 pt-8 sm:pt-10 border-t border-gray-200/80">
      {/* Desktop Banner: tos7.png (hidden on mobile, visible on desktop) */}
      <div className="hidden lg:flex relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[962/150] min-h-[140px] items-center">
        <Image
          src="/images/Terms-of-Service/tos7.png"
          alt="Part 06 Data, privacy, security, cookies and AI banner background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center px-6 sm:px-10">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-1">
            PART 06
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Data, privacy, security, cookies &amp; AI
          </h2>
        </div>
      </div>

      {/* Mobile Banner: tos25.png (visible on mobile only, hidden on desktop) */}
      <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/150] min-h-[120px] items-center">
        <Image
          src="/images/Terms-of-Service/tos25.png"
          alt="Part 06 Data, privacy, security, cookies & AI banner mobile"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-5 py-4">
          <span className="text-[9px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-0.5">
            PART 06
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
            Data, privacy, security, cookies &amp; AI
          </h2>
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed">
        Cross-policy terms — the specialist policies stay authoritative.
      </p>

      {/* Source-Backed Card */}
      <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-3.5 sm:p-4 flex items-start gap-3">
        <span className="text-[10px] font-bold text-[#0B6657] uppercase tracking-wider bg-white/80 border border-[#BCE8D3] px-2 py-0.5 rounded font-mono shrink-0">
          SOURCE-BACKED
        </span>
        <p className="text-xs sm:text-[13px] text-[#0D1C27] leading-relaxed">
          AI may assist; consequential decisions remain subject to human or policy authority.
        </p>
      </div>

      {/* Legal Subsections 6.1 to 6.3 */}
      <div className="flex flex-col gap-3">
        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 6.1 AI-assisted features
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 6.2 User content &amp; confidential information
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 6.3 Security responsibilities &amp; responsible disclosure
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>
      </div>

      {/* Bottom Cross-Links */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
        <Link
          href="/privacy-policy"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>Privacy Policy</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>

        <Link
          href="/cookie-policy"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>Cookie Policy</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>

        <Link
          href="/ai-transparency"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>AI Transparency</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>

        <Link
          href="/responsible-disclosure"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>Responsible Disclosure</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>
      </div>
    </div>
  );
}
