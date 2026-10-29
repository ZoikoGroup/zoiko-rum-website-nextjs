"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Link2, BarChart3, FileSpreadsheet } from "lucide-react";

export default function AuditReportingHero() {
  const pills = [
    { label: "Role-aware access", icon: ShieldCheck },
    { label: "Source-linked evidence", icon: Link2 },
    { label: "Defined metrics", icon: BarChart3 },
    { label: "Controlled exports", icon: FileSpreadsheet },
  ];

  return (
    <section className="relative w-full bg-[#07131B] text-white overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Hero Image with Deep Navy Gradient */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/images/audit-and-reporting/image (24).png"
          alt="Audit & Reporting Hero Background"
          fill
          priority
          className="object-cover object-center opacity-70 mix-blend-luminosity"
        />
      </div>

      <div className="relative z-10 max-w-[1344px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headings, Copy, Actions & Trust Pills */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 lg:gap-7">
            {/* Eyebrow Breadcrumb */}
            <div className="inline-flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#10D096] animate-pulse" />
              <span className="text-[#38BDF8] sm:text-[#5EEAD4] text-xs font-medium font-['Geist_Mono'] uppercase tracking-widest">
                Contracts &amp; Controls / Audit &amp; Reporting
              </span>
            </div>

            {/* Main Headline */}
            <div className="flex flex-col">
              <h1 className="text-4xl sm:text-5xl lg:text-[68px] font-semibold font-['Geist'] leading-[1.08] tracking-tight text-white">
                Trace every <span className="text-white">material</span>
                <br />
                <span>engagement decision</span>
              </h1>
              <div className="mt-2 text-3xl sm:text-5xl lg:text-7xl  text-[#38BDF8] sm:text-[#5EEAD4]">
                — and keep the evidence connected.
              </div>
            </div>

            {/* Subtitle */}
            <p className="max-w-[680px] text-gray-300 text-base sm:text-lg font-normal font-['Geist'] leading-relaxed">
              ZoikoRum brings decisions, changes, approvals and governed engagement events into an
              inspectable audit trail, then lets authorized teams analyze activity and create controlled
              evidence exports without losing source context.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/request-demo"
                className="min-h-12 px-6 bg-white hover:bg-stone-100 text-[#07131B] rounded-[10px] font-semibold font-['Geist'] text-base transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-lg shadow-black/20 group"
              >
                <span>Request Enterprise Demo</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#product-audit-view"
                className="min-h-12 px-6 rounded-[10px] border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-medium font-['Geist'] text-base transition-all duration-200 inline-flex items-center justify-center"
              >
                Explore Audit &amp; Reporting
              </Link>
            </div>

            {/* Feature Pills Strip */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4">
              {pills.map((pill) => (
                <div
                  key={pill.label}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10D096]" />
                  <span className="text-gray-200 text-xs font-normal font-['Geist'] tracking-wide">
                    {pill.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Photo Gallery Cards matching Figma layout */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[430px] h-[340px] sm:h-[360px]">
              {/* Tall Left Card */}
              <div className="absolute left-0 top-0 w-[205px] h-[330px] sm:h-[350px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0F2231]/80 backdrop-blur-sm group">
                <Image
                  src="/images/audit-and-reporting/image (26).png"
                  alt="Audit Trail Verification"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="210px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="px-2 py-0.5 bg-black/60 rounded text-[11px] font-['Geist_Mono'] text-white/90 backdrop-blur-xs">
                    ENG-1042 · Live
                  </span>
                </div>
              </div>

              {/* Top Right Card */}
              <div className="absolute right-0 top-0 w-[205px] h-[160px] sm:h-[168px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0F2231]/80 backdrop-blur-sm group">
                <Image
                  src="/images/audit-and-reporting/image (27).png"
                  alt="Decision Record Signoff"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="210px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <span className="px-2 py-0.5 bg-black/60 rounded text-[11px] font-['Geist_Mono'] text-white/90 backdrop-blur-xs">
                    Policy P-17 Verified
                  </span>
                </div>
              </div>

              {/* Bottom Right Card */}
              <div className="absolute right-0 bottom-0 w-[205px] h-[160px] sm:h-[168px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0F2231]/80 backdrop-blur-sm group">
                <Image
                  src="/images/audit-and-reporting/image (28).png"
                  alt="Cryptographic Hash Evidence"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="210px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <span className="px-2 py-0.5 bg-black/60 rounded text-[11px] font-['Geist_Mono'] text-[#10D096] backdrop-blur-xs">
                    Evidence Sealed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
