"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function TermsSection9GoverningLaw() {
  return (
    <div id="section-9" className="flex flex-col gap-5 sm:gap-6 pt-8 sm:pt-10 border-t border-gray-200/80">
      {/* Desktop Banner: tos10.png (hidden on mobile, visible on desktop) */}
      <div className="hidden lg:flex relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[962/150] min-h-[140px] items-center">
        <Image
          src="/images/Terms-of-Service/tos10.png"
          alt="Part 09 Governing law, disputes, notices and regional schedules banner background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center px-6 sm:px-10">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-1">
            PART 09
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Governing law, disputes, notices &amp; regional schedules
          </h2>
        </div>
      </div>

      {/* Mobile Banner: tos28.png (visible on mobile only, hidden on desktop) */}
      <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/150] min-h-[120px] items-center">
        <Image
          src="/images/Terms-of-Service/tos28.png"
          alt="Part 09 Governing law, disputes, notices & regional schedules banner mobile"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-5 py-4">
          <span className="text-[9px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-0.5">
            PART 09
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
            Governing law, disputes, notices &amp; regional schedules
          </h2>
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed">
        Jurisdiction-specific terms render only from approved source modules.
      </p>

      {/* Legal Subsections 9.1 to 9.4 */}
      <div className="flex flex-col gap-3">
        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 9.1 Governing law, venue &amp; dispute forum
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 9.2 Legal notices &amp; communications
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 9.3 General provisions
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 9.4 Regional / jurisdiction-specific schedules
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Shown only where a Legal-approved schedule exists for your region.
          </p>
        </div>
      </div>

      {/* Bottom Cross-Link */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
        <Link
          href="/legal-regulatory-notices"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>Legal &amp; Regulatory Notices</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>
      </div>
    </div>
  );
}
