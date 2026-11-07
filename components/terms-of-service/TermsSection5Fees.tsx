"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function TermsSection5Fees() {
  return (
    <div id="section-5" className="flex flex-col gap-5 sm:gap-6 pt-8 sm:pt-10 border-t border-gray-200/80">
      {/* Desktop Banner: tos6.png (hidden on mobile, visible on desktop) */}
      <div className="hidden lg:flex relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[962/150] min-h-[140px] items-center">
        <Image
          src="/images/Terms-of-Service/tos6.png"
          alt="Part 05 Fees, payments, refunds and disputes banner background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center px-6 sm:px-10">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-1">
            PART 05
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Fees, payments, refunds &amp; disputes
          </h2>
        </div>
      </div>

      {/* Mobile Banner: tos24.png (visible on mobile only, hidden on desktop) */}
      <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/150] min-h-[120px] items-center">
        <Image
          src="/images/Terms-of-Service/tos24.png"
          alt="Part 05 Fees, payments, refunds & disputes banner mobile"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-5 py-4">
          <span className="text-[9px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-0.5">
            PART 05
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
            Fees, payments, refunds &amp; disputes
          </h2>
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed">
        Commercial terms with exact applicable wording — never summarized protections.
      </p>

      {/* Source-Backed Cards */}
      <div className="flex flex-col gap-3">
        <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-3.5 sm:p-4 flex items-start gap-3">
          <span className="text-[10px] font-bold text-[#0B6657] uppercase tracking-wider bg-white/80 border border-[#BCE8D3] px-2 py-0.5 rounded font-mono shrink-0">
            SOURCE-BACKED
          </span>
          <p className="text-xs sm:text-[13px] text-[#0D1C27] leading-relaxed">
            Payment protections and features may vary by jurisdiction and program; the exact applicable terms govern.
          </p>
        </div>

        <div className="w-full bg-[#EAF5EE] border border-[#CDE9DA] rounded-xl p-3.5 sm:p-4 flex items-start gap-3">
          <span className="text-[10px] font-bold text-[#0B6657] uppercase tracking-wider bg-white/80 border border-[#BCE8D3] px-2 py-0.5 rounded font-mono shrink-0">
            SOURCE-BACKED
          </span>
          <p className="text-xs sm:text-[13px] text-[#0D1C27] leading-relaxed">
            The applicable dispute process depends on the governing terms and supported jurisdiction.
          </p>
        </div>
      </div>

      {/* Legal Subsections 5.1 to 5.4 */}
      <div className="flex flex-col gap-3">
        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 5.1 Fees, billing &amp; taxes
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 5.2 Payment protection, funding, releases &amp; payouts
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 5.3 Refunds, reversals, holds &amp; payment disputes
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>

        <div className="w-full bg-white border border-gray-200/80 rounded-xl p-4 sm:p-5">
          <div className="text-xs font-bold text-[#0D1C27] mb-1 font-mono">
            § 5.4 Dispute resolution &amp; engagement evidence
          </div>
          <p className="text-xs text-[#7A8B99] leading-relaxed">
            Counsel-approved text appears here only after Legal approval.
          </p>
        </div>
      </div>

      {/* Bottom Cross-Links */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
        <Link
          href="/fees-billing"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>Fees &amp; Billing</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>

        <Link
          href="/payments-payouts"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>Payment Protection</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>

        <Link
          href="/dispute-resolution"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-[#0D1C27] hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>Dispute Resolution</span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
        </Link>
      </div>
    </div>
  );
}
