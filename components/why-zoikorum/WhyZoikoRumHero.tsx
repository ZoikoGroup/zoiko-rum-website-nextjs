"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function WhyZoikoRumHero() {
  const [viewState, setViewState] = useState<"fragmented" | "connected">(
    "connected",
  );

  return (
    <section
      id="why-zoikorum"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Main Grid: Hero Text & Interactive Preview Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, Subtitle & Action CTA Group */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Category Breadcrumb */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                COMPANY · WHY ZOIKORUM
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-[56px] lg:text-[62px] font-semibold tracking-tight text-[#111827] leading-[1.05] mb-6">
              Find professional <br />
              expertise. <br />
              <span className="text-[#0E5A44]">Keep the</span> <br />
              <span className="text-[#0E5A44]">engagement</span> <br />
              <span className="text-[#0E5A44]">accountable.</span>
            </h1>

            {/* Narrative Subtitle */}
            <p className="text-sm sm:text-base text-[#4B5563] font-normal leading-relaxed mb-8 max-w-xl">
              ZoikoRum connects professional discovery with explicit trust
              signals, structured scope, governed approvals, supported
              payment-protection workflows and durable engagement records — so
              important work does not have to depend on disconnected tools and
              blind trust.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto mb-8">
              <Link
                href="#find-professionals"
                className="inline-flex items-center justify-center rounded-xl bg-[#0E5A44] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0A4333] transition-colors shadow-xs"
              >
                Find Professionals &rarr;
              </Link>

              <Link
                href="/requirements/post"
                className="inline-flex items-center justify-center rounded-xl bg-white border border-black/10 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#111827] hover:bg-gray-50 transition-colors shadow-2xs"
              >
                Post a Requirement
              </Link>

              <Link
                href="#enterprise"
                className="inline-flex items-center justify-center px-4 py-3.5 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors"
              >
                Explore Enterprise &rarr;
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive State Card */}
          <div className="lg:col-span-6 bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-6">
            {/* Header with Title & Segmented Toggle Switcher */}
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                One governed engagement
              </h3>

              {/* Segmented Switcher */}
              <div className="p-1 rounded-xl bg-[#EBE8E0] inline-flex border border-black/5">
                <button
                  type="button"
                  onClick={() => setViewState("fragmented")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    viewState === "fragmented"
                      ? "bg-white text-[#111827] shadow-2xs"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  Fragmented
                </button>
                <button
                  type="button"
                  onClick={() => setViewState("connected")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    viewState === "connected"
                      ? "bg-white text-[#111827] shadow-2xs"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  Connected
                </button>
              </div>
            </div>

            {/* Media Box */}
            <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden bg-gray-100">
              <Image
                src="/images/why/1.png"
                alt="Professional working focused at desktop screen on connected engagement workflows"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className={`object-cover transition-all duration-300 ${
                  viewState === "fragmented"
                    ? "grayscale opacity-60"
                    : "grayscale-0 opacity-100"
                }`}
                priority
              />
            </div>

            {/* Dynamic Status Callout Banner */}
            <div
              className={`rounded-2xl p-4 transition-colors ${
                viewState === "connected"
                  ? "bg-[#E1EDE8] text-[#0E5A44] border border-[#0E5A44]/10"
                  : "bg-gray-100 text-[#4B5563] border border-black/10"
              }`}
            >
              <p className="text-xs font-normal leading-relaxed">
                {viewState === "connected" ? (
                  <>
                    <strong className="font-bold">Connected:</strong> who is
                    involved, what was agreed, who approved it, what was
                    delivered, payment state and the record — in one engagement.
                  </>
                ) : (
                  <>
                    <strong className="font-bold">Fragmented:</strong> scattered
                    emails, unverified messages, untracked payments, and
                    ambiguous approvals across isolated tools.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Citation Policy Footer */}
        <p className="text-[11px] font-normal text-[#6B7280] leading-normal pt-4 border-t border-black/10">
          Exact verification, eligibility, payment protections,
          regulated-service availability and enterprise controls vary by
          service, jurisdiction, organization and approved program terms.
        </p>
      </div>
    </section>
  );
}
