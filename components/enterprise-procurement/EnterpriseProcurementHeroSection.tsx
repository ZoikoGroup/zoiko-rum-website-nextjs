"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function EnterpriseProcurementHeroSection() {
  return (
    <section
      id="enterprise-procurement-hero"
      className="w-full bg-[#0F1D26] py-14 sm:py-16 lg:py-20 px-4 md:px-8 lg:px-12 antialiased text-white"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-12">
        {/* Top Row: Breadcrumb, Title, Summary & CTAs */}
        <div className="flex flex-col gap-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium"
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
            <Link
              href="/enterprise"
              className="text-white/65 hover:text-white transition-colors"
            >
              Enterprise
            </Link>
            <span className="text-white/40" aria-hidden="true">
              /
            </span>
            <span className="text-[#4ED4A4]">Enterprise Procurement</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-end">
            <div className="lg:col-span-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight text-white leading-[1.05]">
                Enterprise
                <br />
                Procurement
              </h1>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-5">
              <p className="text-base sm:text-lg lg:text-[20px] text-white/90 leading-relaxed max-w-xl font-normal">
                Explore professional expertise for enterprise needs with clearer
                sourcing, evaluation and engagement considerations.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/enterprise/demo"
                  className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] px-6 py-3 text-xs sm:text-sm font-semibold text-[#071614] hover:bg-[#62E2B4] transition-colors"
                >
                  Request Enterprise Demo
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:border-white/50 hover:bg-white/[0.08] transition-colors"
                >
                  Explore Expertise
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Image with Bottom-Left Disclaimer Overlay */}
        <div className="relative w-full aspect-[16/9.5] sm:aspect-[16/6] rounded-[28px] overflow-hidden bg-[#142220] border border-white/10 shadow-[0_16px_40px_#00000066]">
          <Image
            src="/images/enterprise-procurement/1.png"
            alt="Enterprise procurement team collaborating over sourcing documentation"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-top"
            priority
          />

          <div className="relative z-10 h-full flex items-end p-5 sm:p-7 lg:p-8">
            <div className="max-w-sm rounded-2xl bg-white px-5 py-4 text-[#102029] shadow-[0_10px_28px_#00000033]">
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#253330]">
                ZoikoRum provides marketplace and engagement infrastructure.
                Independent professionals or firms deliver the underlying
                services under applicable terms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
