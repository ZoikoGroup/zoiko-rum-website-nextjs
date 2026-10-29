import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SecurityOverviewHero() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Main Hero Container with Background Image */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex flex-col justify-end p-8 sm:p-12 lg:p-16 shadow-lg border border-black/5 bg-gray-900">
          {/* Background Image with Dark Overlay */}
          <Image
            src="/images/sec/1.png"
            alt="Team working together at office workspace"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
            priority
          />

          {/* Bottom-Anchored Content Group */}
          <div className="relative z-10 max-w-2xl flex flex-col items-start text-left">
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rotate-45 border border-[#9ED6CF] shrink-0" />
              <span className="text-xs font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                SECURITY & PRIVACY · SECURITY OVERVIEW
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-[54px] lg:text-[58px] font-semibold tracking-tight text-white leading-[1.08] mb-6">
              See how platform security is structured{" "}
              <span className="text-[#9ED6CF]">
                — and where the evidence lives.
              </span>
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-8 max-w-xl">
              ZoikoRum connects identity, role-aware access, administrative
              traceability and source-backed security controls to the
              marketplace and engagement environment. This overview shows what a
              security statement means, its scope and currentness, and where to
              go for data protection, privacy, vulnerability reporting or live
              service health.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/enterprises"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore Enterprise</span>
                <ArrowRight className="w-4 h-4 text-[#111827]" />
              </Link>

              <Link
                href="/data-protection"
                className="inline-flex items-center justify-center hover:bg-black/60 backdrop-blur-md text-white border border-white/20 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors"
              >
                See Data Protection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
