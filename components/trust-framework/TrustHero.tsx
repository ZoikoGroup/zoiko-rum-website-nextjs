import React from "react";
import Image from "next/image";
import Link from "next/link";

interface DetailRow {
  label: string;
  value: string;
  isWarning?: boolean;
}

const DETAIL_ROWS: DetailRow[] = [
  { label: "SUBJECT", value: "Example professional · Individual" },
  { label: "SCOPE", value: "INDIVIDUAL · [MARKET]" },
  { label: "SOURCE", value: "PROFESSIONAL VERIFICATION" },
  { label: "CURRENTNESS", value: "CHECKED [DATE]" },
  {
    label: "MEANS",
    value:
      "THE REQUIRED IDENTITY EVIDENCE WAS COMPLETED FOR THIS SUBJECT AND MARKET.",
  },
  {
    label: "DOESN'T MEAN",
    value: "A CREDENTIAL, ELIGIBILITY OR QUALITY GUARANTEE.",
    isWarning: true,
  },
] as const;

export default function TrustHero() {
  return (
    <section className="w-full bg-[#F7F5F0] py-12 px-4 md:px-8 lg:px-12 antialiased">
      {/* Container set specifically to max-w-[1440px] */}
      <div className="max-w-[1440px] mx-auto">
        {/* Main Card Container with #0F151B Background */}
        <div className="relative overflow-hidden rounded-[36px] bg-[#0F151B] border border-black/10 shadow-2xl p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Headlines, Body & CTA Buttons */}
            <div className="lg:col-span-6 flex flex-col items-start z-10">
              {/* Kicker Header */}
              <div className="flex items-center gap-2 mb-4">
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                <span className="font-mono text-xs font-semibold tracking-widest text-[#9ED6CF] uppercase">
                  TRUST & SAFETY
                </span>
              </div>

              {/* Headline with Pill Border Highlight */}
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] max-w-120 font-semibold tracking-tight text-white leading-[1.08] mb-6">
                Trust you can{" "}
                <span className="inline-block border border-[#9ED6CF] text-black px-4 py-0.5 rounded-full bg-[#9ED6CF]">
                  inspect,
                </span>{" "}
                <span className="text-[#FFFFFF80]">
                  not <br className="hidden sm:inline" />
                  just accept.
                </span>
              </h1>

              {/* Subheading Body Text */}
              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-xl mb-8">
                ZoikoRum brings professional verification, reputation and safety
                pathways into an explainable trust framework — so buyers can see
                what a status means, professionals can understand what is
                visible, and both sides can follow the right specialist process
                when something changes.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <Link
                  href="/find-professionals"
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
                >
                  Find Professionals →
                </Link>

                <Link
                  href="/professional-verification"
                  className="inline-flex items-center justify-center bg-[#111827]/80 hover:bg-[#111827] text-white border border-white/20 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
                >
                  Explore Professional Verification
                </Link>
              </div>
            </div>

            {/* Right Column: Combined Image Container with Floating Detail Card Offset Left */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[620px]">
                {/* Main Combined Hero Image Card */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-[28px] overflow-hidden border border-white/10 shadow-xl bg-gray-900">
                  <Image
                    src="/images/trust/hero.png"
                    alt="Trust and safety interface inspection with identity details"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating "Why this status? - Identity" Card Overlaid & Offset Outside Left */}
                <div className="relative lg:absolute bottom-6 left-0 lg:-left-12 z-20 w-full sm:w-[320px] bg-white/95 backdrop-blur-md rounded-[20px] p-4 border border-black/10 shadow-2xl flex flex-col gap-3 mt-4 lg:mt-0">
                  {/* Status Header */}
                  <div className="flex items-center justify-between gap-2 border-b border-black/5 pb-2">
                    <span className="text-xs font-bold text-[#111827]">
                      Why this status? - Identity
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5">
                      Current
                    </span>
                  </div>

                  {/* Detail Key-Value Rows */}
                  <div className="flex flex-col gap-2">
                    {DETAIL_ROWS.map((row, index) => (
                      <div key={index} className="flex flex-col gap-0.5">
                        <span className="text-[9px] font-mono font-bold tracking-wider text-[#6B7280] uppercase">
                          {row.label}
                        </span>
                        <span
                          className={`text-[10px] font-mono leading-tight ${
                            row.isWarning
                              ? "text-[#855B14] font-semibold"
                              : "text-[#374151]"
                          }`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
