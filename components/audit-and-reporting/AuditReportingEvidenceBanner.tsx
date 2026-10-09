"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function AuditReportingEvidenceBanner() {
  return (
    <section id="evidence-source-banner" className="w-full bg-[#FAF9F6] py-8 sm:py-12 border-b border-stone-200/80">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full min-h-[420px] rounded-3xl overflow-hidden shadow-lg">
          {/* Background Photographic Image 1280x420 */}
          <div className="absolute inset-0">
            <Image
              src="/images/audit-and-reporting/image (31).png"
              alt="Evidence connected to source"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
            {/* Linear Gradient Overlay matching Figma: azure/8 85% -> 45% -> 15% */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B151E]/95 via-[#0B151E]/70 to-[#0B151E]/20" />
          </div>

          {/* Banner Content */}
          <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-[560px] flex flex-col items-start justify-center min-h-[420px] gap-6">
            {/* Eyebrow */}
            <div className="text-gray-300 text-xs font-normal font-['Geist_Mono'] uppercase tracking-widest">
              — SOURCE-LINKED · ROLE-AWARE · CONTROLLED
            </div>

            {/* Headline */}
            <div className="flex flex-col gap-0.5">
              <h2 className="text-white text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight">
                Evidence that
              </h2>
              <div className="text-white text-4xl sm:text-5xl leading-tight">
                <span className="font-semibold font-['Geist']">stays </span>
                <span className="font-normal font-['Instrument_Serif'] italic">with its source.</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm sm:text-base font-normal font-['Geist'] leading-relaxed">
              Reports and exports are derived from governed records, permission-checked before anything leaves, and logged as audit events themselves.
            </p>

            {/* CTA Button */}
            <div className="pt-1">
              <Link
                href="#controlled-export-builder"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-white hover:bg-stone-100 text-gray-900 rounded-lg text-sm font-semibold font-['Geist'] transition-colors shadow-xs"
              >
                Build an export
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
