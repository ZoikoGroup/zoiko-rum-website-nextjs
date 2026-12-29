"use client";

import React from "react";
import Link from "next/link";

interface RoleResponsibility {
  readonly role: string;
  readonly summary: string;
}

const ROLE_RESPONSIBILITIES: readonly RoleResponsibility[] = [
  {
    role: "ZoikoRum",
    summary:
      "Provides the infrastructure. It does not itself provide regulated professional advice or services.",
  },
  {
    role: "Independent providers",
    summary: "Deliver the professional services.",
  },
  {
    role: "You",
    summary: "Decide who is suitable, using the profile and applicable terms.",
  },
] as const;

export default function PlatformOverviewHeroSection() {
  return (
    <section
      id="platform-overview-hero"
      className="w-full bg-[#091514] py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Breadcrumb, Heading, Value Proposition & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-5">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm font-medium"
          >
            <Link
              href="/"
              className="text-white/65 hover:text-white transition-colors"
            >
              Home
            </Link>
            <span className="text-white/40" aria-hidden="true">
              /
            </span>
            <span className="text-[#4ED4A4]">Platform Overview</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight text-white leading-[1.06]">
            Platform Overview
          </h1>

          <p className="text-lg sm:text-xl lg:text-[22px] font-semibold text-white leading-snug max-w-2xl">
            ZoikoRum provides marketplace and professional-engagement
            infrastructure.
          </p>

          <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-xl font-normal">
            Independent professionals or professional-services organizations
            provide the underlying services, subject to applicable engagement
            terms.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/firms"
              className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] px-6 py-3 text-sm font-semibold text-[#071614] hover:bg-[#62E2B4] transition-colors"
            >
              Browse Firms
            </Link>

            <Link
              href="/requirements/new"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white hover:border-white/45 hover:bg-white/[0.07] transition-colors"
            >
              Post a Requirement
            </Link>
          </div>
        </div>

        {/* Right Column: Who Does What Card */}
        <div className="lg:col-span-5">
          <div className="rounded-[24px] bg-[#0F1E1D] border border-white/10 p-7 sm:p-8 flex flex-col">
            <h2 className="text-lg sm:text-xl font-bold text-white pb-5 border-b border-white/10">
              Who does what
            </h2>

            <div className="divide-y divide-white/10">
              {ROLE_RESPONSIBILITIES.map((item) => (
                <div
                  key={item.role}
                  className="py-5 first:pt-5 last:pb-1 flex flex-col gap-1.5"
                >
                  <h3 className="text-sm font-semibold text-[#4ED4A4]">
                    {item.role}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
