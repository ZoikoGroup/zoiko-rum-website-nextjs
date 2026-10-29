"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface TrustSignalItem {
  title: string;
  subtitle: string;
  badgeText: string;
  badgeStyle: string;
}

const TRUST_SIGNALS: TrustSignalItem[] = [
  {
    title: "Identity checked",
    subtitle: "Individual · [market] · [date]",
    badgeText: "Current",
    badgeStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
  },
  {
    title: "Credential checked",
    subtitle: "[Credential] · current until [date]",
    badgeText: "Current",
    badgeStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
  },
  {
    title: "Eligibility",
    subtitle: "[Service] in [jurisdiction]",
    badgeText: "Contextual",
    badgeStyle: "bg-gray-100 text-[#4B5563] border-black/10",
  },
  {
    title: "Reviews",
    subtitle: "Experience signal — separate from verification",
    badgeText: "[n] reviews",
    badgeStyle: "bg-gray-100 text-[#6B7280] border-black/10",
  },
];

export default function TrustSignalsSection() {
  return (
    <section
      id="trust-signals"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Professional Trust Card Widget */}
        <div className="lg:col-span-6 bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-6">
          {/* Card Header Profile */}
          <div className="flex items-center gap-4 pb-4 border-b border-black/10">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0 border border-black/10">
              <Image
                src="/images/why/12.png"
                alt="Example professional portrait for trust signal verification"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-sm font-bold text-[#111827]">
                Example professional
              </h3>
              <span className="text-[11px] font-mono text-[#6B7280]">
                Illustrative · no composite trust score
              </span>
            </div>
          </div>

          {/* Trust Signal Rows List */}
          <div className="flex flex-col gap-3">
            {TRUST_SIGNALS.map((signal, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-black/5"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#111827]">
                    {signal.title}
                  </span>
                  <span className="text-[11px] font-mono text-[#6B7280]">
                    {signal.subtitle}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border shrink-0 ${signal.badgeStyle}`}
                >
                  {signal.badgeText}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Title, Subtitle & Action CTA */}
        <div className="lg:col-span-6 flex flex-col items-start">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              TRUST YOU CAN INTERPRET
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-[48px] lg:text-[52px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
            Evidence with its <br />
            meaning <span className="text-[#0E5A44]">— not one</span> <br />
            <span className="text-[#0E5A44]">unexplained badge.</span>
          </h2>

          {/* Narrative */}
          <p className="text-sm sm:text-base text-[#4B5563] font-normal leading-relaxed mb-8">
            Verification and reputation signals provide useful evidence, but
            buyers remain responsible for assessing suitability and
            professionals remain responsible for their services.
          </p>

          {/* CTA Button */}
          <Link
            href="/trust-framework"
            className="inline-flex items-center justify-center rounded-xl bg-[#0F151B] px-6 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#1C2530] transition-colors shadow-xs"
          >
            Trust Framework
          </Link>
        </div>
      </div>
    </section>
  );
}
