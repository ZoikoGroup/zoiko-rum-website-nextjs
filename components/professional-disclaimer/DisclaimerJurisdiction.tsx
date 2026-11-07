"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function DisclaimerJurisdiction() {
  return (
    <section
      id="jurisdiction"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Content (7 cols) */}
        <div className="col-span-7 flex flex-col items-start justify-center">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono mb-2">
            — JURISDICTION &amp; REGULATED SERVICES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12] mb-4">
            No global equivalence{" "}
            <span className="text-[#0B6657]">assumed.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mb-6 max-w-xl">
            Professional authorization, regulated-service availability and payment features can vary by jurisdiction. Confirm authorization from the authoritative professional source where required.
          </p>

          {/* 3 Checkmark Points */}
          <div className="flex flex-col gap-3 w-full max-w-xl">
            <div className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Eligibility is shown in its service and jurisdiction context.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Marketplace removal isn&apos;t professional regulatory discipline.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#0B6657] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                Legal meaning isn&apos;t personalized from your IP address.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Visual with pd8.png (5 cols) */}
        <div className="col-span-5 relative flex items-center justify-center w-full">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-lg aspect-[500/360] bg-gray-100">
            <Image
              src="/images/Professional-Disclaimer/pd8.png"
              alt="Professional working in international sunny environment"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Mobile Image: pd27.png on top */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/210] mb-5 bg-gray-100">
          <Image
            src="/images/Professional-Disclaimer/pd27.png"
            alt="International architectural jurisdiction context"
            fill
            className="object-cover"
          />
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-4">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — JURISDICTION &amp; REGULATED SERVICES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            No global equivalence{" "}
            <span className="text-[#0B6657]">assumed.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed mt-1">
            Professional authorization, regulated-service availability and payment features can vary by jurisdiction. Confirm authorization from the authoritative professional source where required.
          </p>
        </div>

        {/* 3 Bullet Points */}
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-2.5">
            <Check className="w-3.5 h-3.5 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5A6A78] leading-relaxed">
              Eligibility is shown in its service and jurisdiction context.
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <Check className="w-3.5 h-3.5 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5A6A78] leading-relaxed">
              Marketplace removal isn&apos;t professional regulatory discipline.
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <Check className="w-3.5 h-3.5 text-[#0B6657] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5A6A78] leading-relaxed">
              Legal meaning isn&apos;t personalized from your IP address.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
