"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Check } from "lucide-react";

export default function DescribeTheWorkKeepControl() {
  const footerHighlights = [
    { label: "Outcome first" },
    { label: "Clear constraints" },
    { label: "Review before sharing" },
    { label: "Connected next steps" },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full mb-16">
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start gap-8">
            {/* Top Tag */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                POST A REQUIREMENT
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight leading-[1.08]">
              Describe the work.{" "}
              <span className="text-[#0A6660] font-semibold block">
                Keep control of the details.
              </span>
            </h1>

            {/* Description Subtitle */}
            <p className="text-[#555555] text-sm sm:text-base leading-relaxed max-w-xl">
              Start with the outcome you need. Add scope, timing, fit and
              commercial context when it matters. Review everything before you
              submit, then continue to relevant professionals and supported
              engagement workflows.
            </p>

            {/* CTAs */}
            <div className="flex items-center gap-4 flex-wrap pt-2">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-[#0A6660] hover:bg-[#08524d] text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-md"
              >
                Start a requirement
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#registry"
                className="bg-white hover:bg-neutral-50 text-[#1A1A1A] border border-[#E6E2D8] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-xs"
              >
                Find professionals instead
              </a>
            </div>

            {/* Security Notice */}
            <div className="flex items-start gap-3 text-xs text-[#555555] max-w-md pt-2">
              <ShieldCheck className="w-4 h-4 text-[#0A6660] flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                You review everything before it&apos;s shared. Do not include
                passwords, payment-card information or unnecessary sensitive
                personal information.
              </p>
            </div>
          </div>

          {/* Right Column: Hero Image with Floating Requirement Preview Card */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Hero Image Container */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[11/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/post/1.png"
                alt="Workspace desk with laptop"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlaid Floating Requirement Preview Card */}
            <div className="absolute left-4 sm:left-[-66px] -bottom-8 sm:-bottom-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl p-6 border border-[#E6E2D8] shadow-2xl flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase font-semibold">
                  REQUIREMENT PREVIEW
                </span>
                <span className="font-mono text-[9px] px-2.5 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] uppercase font-semibold">
                  FIELD LABELS ONLY
                </span>
              </div>

              {/* Input Skeleton Preview Mockup */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-[#1A1A1A]">
                    What do you need help with?
                  </span>
                  <div className="h-14 w-full bg-[#F3EFE6]/80 rounded-xl border border-dashed border-[#CBD5E1]" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#1A1A1A]">
                      Category
                    </span>
                    <div className="h-9 w-full bg-[#F3EFE6]/80 rounded-xl border border-dashed border-[#CBD5E1]" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#1A1A1A]">
                      Work mode
                    </span>
                    <div className="h-9 w-full bg-[#F3EFE6]/80 rounded-xl border border-dashed border-[#CBD5E1]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#1A1A1A]">
                      Desired timing
                    </span>
                    <div className="h-9 w-full bg-[#F3EFE6]/80 rounded-xl border border-dashed border-[#CBD5E1]" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-[#1A1A1A]">
                      Commercial preference
                    </span>
                    <div className="h-9 w-full bg-[#F3EFE6]/80 rounded-xl border border-dashed border-[#CBD5E1]" />
                  </div>
                </div>
              </div>

              {/* Card Bottom Row */}
              <div className="flex items-center justify-between pt-2 border-t border-[#F2EFE9]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0A6660]" />
                  <span className="font-mono text-[10px] text-[#777777]">
                    Draft saved
                  </span>
                </div>
                <div className="h-8 w-24 bg-[#1F2937] rounded-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Highlights Line */}
        <div className="border-t border-[#E6E2D8] pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
          {footerHighlights.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#0A6660] flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
