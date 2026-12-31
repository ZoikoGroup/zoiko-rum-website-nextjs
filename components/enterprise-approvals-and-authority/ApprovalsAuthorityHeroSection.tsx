"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ApprovalsAuthorityHeroSection() {
  return (
    <section
      id="approvals-authority-hero"
      className="w-full bg-[#F5F5F2] py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Breadcrumb, Heading, Summary, CTAs & Disclaimer */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium"
          >
            <Link
              href="/"
              className="text-[#52605D] hover:text-[#102029] transition-colors"
            >
              Home
            </Link>
            <span className="text-[#9BA5A2]" aria-hidden="true">
              /
            </span>
            <Link
              href="/enterprise"
              className="text-[#0E5A44] hover:text-[#093E2F] transition-colors"
            >
              Enterprise
            </Link>
            <span className="text-[#9BA5A2]" aria-hidden="true">
              /
            </span>
            <span className="text-[#52605D]">Approvals &amp; Authority</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight text-[#0E1C1A] leading-[1.04]">
            Approvals &amp;
            <br />
            Authority
          </h1>

          <p className="text-base sm:text-lg lg:text-[19px] text-[#34403D] leading-relaxed max-w-xl font-normal">
            Explore how organizations can define decision rights, review
            responsibilities and accountability across procurement workflows.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/enterprise/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#0E6A58] hover:bg-[#0B5547] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              Discuss Enterprise Requirements
            </Link>

            <Link
              href="/governance/policy-engine"
              className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white hover:bg-[#EFEFE9] px-6 py-3 text-xs sm:text-sm font-semibold text-[#102029] transition-colors"
            >
              Explore Policy Controls
            </Link>
          </div>

          <div className="w-full max-w-xl border-t border-black/10 pt-4">
            <p className="text-xs text-[#6B7673] leading-relaxed">
              Actual capabilities depend on confirmed product scope,
              configuration and contract terms.
            </p>
          </div>
        </div>

        {/* Right Column: Rounded Feature Image */}
        <div className="lg:col-span-6">
          <div className="relative w-full aspect-[4/3.6] sm:aspect-[16/13] rounded-[28px] overflow-hidden bg-[#ECEBE6] border border-black/10 shadow-[0_12px_32px_#00000012]">
            <Image
              src="/images/approval/1.png"
              alt="Enterprise leaders reviewing specifications and approval documentation together"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
