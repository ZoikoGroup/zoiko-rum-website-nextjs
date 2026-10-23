"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ProtectionStorageLocation() {
  return (
    <section
      id="protection-storage-location"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              PROTECTION, STORAGE & LOCATION
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Safeguards should be specific. <br />
            <span className="text-[#0E5A44]">
              Location is a claim, not decoration.
            </span>
          </h2>
        </div>

        {/* Two Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Protection (Dual Image Overlay: 7.png base + 6.png gradient) */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[420px] sm:min-h-[460px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            {/* Base Image (/images/data/7.png) */}
            <Image
              src="/images/data/7.png"
              alt="Workspace environment representing data protection infrastructure"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />

            {/* Gradient Overlay Image (/images/data/6.png) */}
            <Image
              src="/images/data/6.png"
              alt="Protection gradient overlay"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover mix-blend-overlay opacity-90"
              priority
            />

            {/* Dark Gradient Bottom Fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                PROTECTION
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Specific, scoped and current
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                Data Protection explains the data-handling view. Security
                Overview owns the broader platform-security architecture.
              </p>

              <Link
                href="/security/overview"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
              >
                Security Overview
              </Link>
            </div>
          </div>

          {/* Card 2: Storage & Residency (Image: 8.png) */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[420px] sm:min-h-[460px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            {/* Image (/images/data/8.png) */}
            <Image
              src="/images/data/8.png"
              alt="Team analyzing storage and residency data on laptop"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                STORAGE & RESIDENCY
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Shown only when sourced
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                Storage or processing location appears only when a current
                authoritative source supports the exact scope. Otherwise:{" "}
                <span className="text-white font-semibold underline decoration-white/40">
                  Not established for public display
                </span>{" "}
                — never guessed, never a decorative map.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
