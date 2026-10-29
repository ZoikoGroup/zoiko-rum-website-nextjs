"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AuditReportingCtaBanner() {
  return (
    <section className="w-full bg-[#F4F3EF] py-16 lg:py-24">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col items-center gap-7">
        {/* Main CTA Card */}
        <div className="w-full bg-[#0B151E] rounded-3xl overflow-hidden shadow-2xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Content Column (7 cols on lg, or 6 cols) */}
          <div className="lg:col-span-6 xl:col-span-6 p-8 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-between gap-8 z-10">
            {/* Top Block: Eyebrow, Heading, Subhead */}
            <div className="flex flex-col gap-4">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2.5">
                <div className="w-4 h-px bg-[#5EEAD4]" />
                <span className="text-[#5EEAD4] text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                  Get started
                </span>
              </div>

              {/* Headline */}
              <div className="flex flex-col">
                <h2 className="text-white text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                  See the full record
                </h2>
                <div className="text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px] text-white">
                  <span>of </span>
                  <span className="text-[#5EEAD4] text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                    every engagement.
                  </span>
                </div>
              </div>

              {/* Subhead */}
              <p className="text-gray-300 text-base font-normal font-['Geist'] leading-6 max-w-[520px] pt-1">
                Walk through the audit timeline, reporting workspace and controlled
                exports with our team.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-3">
                <Link
                  href="/request-demo"
                  className="min-h-11 px-5 py-2.5 bg-white hover:bg-stone-100 text-gray-900 rounded-[10px] text-base font-semibold font-['Geist'] transition-colors shadow-xs inline-flex items-center justify-center cursor-pointer"
                >
                  Request Enterprise Demo
                </Link>

                <Link
                  href="https://app.zoikorum.com/login"
                  className="min-h-11 px-5 py-2.5 rounded-[10px] border border-white/20 hover:border-white/40 text-white text-base font-medium font-['Geist'] transition-colors inline-flex items-center justify-center cursor-pointer"
                >
                  Enterprise Access
                </Link>
              </div>
            </div>

            {/* Bottom 3 Quick-Link Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              {/* Card 1: Review */}
              <Link
                href="/contact?type=procurement-pack"
                className="p-4 bg-[#0F1D28] hover:bg-[#142634] rounded-2xl border border-white/10 hover:border-[#5EEAD4]/40 transition-colors flex flex-col justify-between group cursor-pointer"
              >
                <span className="text-[#5EEAD4] text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                  Review
                </span>
                <span className="text-white group-hover:text-[#5EEAD4] text-base font-semibold font-['Geist'] leading-6 mt-2 transition-colors">
                  Request
                  <br />
                  Procurement
                  <br />
                  Pack →
                </span>
              </Link>

              {/* Card 2: Controls */}
              <Link
                href="/approval-workflows"
                className="p-4 bg-[#0F1D28] hover:bg-[#142634] rounded-2xl border border-white/10 hover:border-[#5EEAD4]/40 transition-colors flex flex-col justify-between group cursor-pointer"
              >
                <span className="text-[#5EEAD4] text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                  Controls
                </span>
                <span className="text-white group-hover:text-[#5EEAD4] text-base font-semibold font-['Geist'] leading-6 mt-2 transition-colors">
                  Approval
                  <br />
                  Workflows →
                </span>
              </Link>

              {/* Card 3: Trust */}
              <Link
                href="/trust-framework"
                className="p-4 bg-[#0F1D28] hover:bg-[#142634] rounded-2xl border border-white/10 hover:border-[#5EEAD4]/40 transition-colors flex flex-col justify-between group cursor-pointer"
              >
                <span className="text-[#5EEAD4] text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                  Trust
                </span>
                <span className="text-white group-hover:text-[#5EEAD4] text-base font-semibold font-['Geist'] leading-6 mt-2 transition-colors">
                  Trust Center →
                </span>
              </Link>
            </div>
          </div>

          {/* Right Photographic Column (6 cols on lg) */}
          <div className="lg:col-span-6 xl:col-span-6 relative min-h-[440px] sm:min-h-[500px] lg:min-h-[569px] bg-[#07131B] overflow-hidden">
            <Image
              src="/images/audit-and-reporting/image (33).png"
              alt="ZoikoRum Executive working on laptop with audit & reporting workspace"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 640px"
              priority
            />
            <div className="absolute inset-0 shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)] pointer-events-none" />
          </div>
        </div>

        {/* Disclaimer / Statutory Notice below Card */}
        <div className="max-w-[734px] px-4 text-center">
          <p className="text-stone-500 text-sm font-normal font-['Geist'] leading-5">
            Audit &amp; Reporting presents controlled projections over source
            domains, which remain authoritative. Exports support review and
            recordkeeping; legal sufficiency depends on jurisdiction, process and
            use case.
          </p>
        </div>
      </div>
    </section>
  );
}
