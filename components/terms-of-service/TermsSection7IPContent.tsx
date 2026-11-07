"use client";

import React from "react";
import Image from "next/image";

export default function TermsSection7IPContent() {
  return (
    <div id="section-7" className="flex flex-col gap-5 sm:gap-6 pt-8 sm:pt-10 border-t border-gray-200/80">
      {/* Desktop Banner: tos8.png (hidden on mobile, visible on desktop) */}
      <div className="hidden lg:flex relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[962/150] min-h-[140px] items-center">
        <Image
          src="/images/Terms-of-Service/tos8.png"
          alt="Part 07 IP, content, third parties and service changes banner background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center px-6 sm:px-10">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-1">
            PART 07
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            IP, content, third parties &amp; service changes
          </h2>
        </div>
      </div>

      {/* Mobile Banner: tos26.png (visible on mobile only, hidden on desktop) */}
      <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/150] min-h-[120px] items-center">
        <Image
          src="/images/Terms-of-Service/tos26.png"
          alt="Part 07 IP, content, third parties & service changes banner mobile"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-5 py-4">
          <span className="text-[9px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-0.5">
            PART 07
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
            IP, content, third parties &amp; service changes
          </h2>
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed">
        Rights in the platform, your materials, external services and how the service may change.
      </p>

      {/* Legal Subsections 7.1 to 7.3 */}
      <div className="flex flex-col gap-3">
        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 7.1 ZoikoRum intellectual property &amp; limited access rights
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 7.2 Third-party services, links &amp; integrations
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 7.3 Service availability, changes &amp; evaluation features
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>
      </div>
    </div>
  );
}
