import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProfVerificationHero() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, Description & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                TRUST & SAFETY · PROFESSIONAL VERIFICATION
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Know what was checked{" "}
              <span className="text-[#0E5A44]">
                — and where that verification applies.
              </span>
            </h1>

            {/* Paragraph */}
            <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed mb-8 max-w-xl">
              ZoikoRum presents professional verification as specific trust
              dimensions with source-backed state, scope and currentness where
              supported. Identity, credentials and professional standing answer
              different questions — and none of them is a universal guarantee of
              suitability or outcome.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="/find-professionals"
                className="inline-flex items-center justify-center gap-2 bg-[#0E5A44] hover:bg-[#0B4836] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
              >
                <span>Find Professionals</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/manage-verification"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#111827] border border-black/10 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
              >
                Manage Verification
              </Link>
            </div>
          </div>

          {/* Right Column: Image and Floating Card Display */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full rounded-[36px] overflow-hidden min-h-[480px] sm:min-h-[520px] shadow-xl border border-black/10 bg-gray-900 flex flex-col justify-end">
              {/* Background Workspace Image */}
              <Image
                src="/images/prof/1.png"
                alt="Professionals working in an office setting"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

              {/* Top Right Floating Badge */}
              <div className="absolute top-6 right-6 z-10">
                <div className="bg-[#0F151BCC] backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-[10px] font-mono text-white">
                  Example professional · illustrative
                </div>
              </div>

              {/* Bottom Floating Interactive Card */}
              <div className="relative z-10 m-6 bg-white/95 backdrop-blur-md rounded-[24px] p-5 border border-black/10 shadow-2xl flex flex-col gap-4">
                {/* Header Row */}
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <span className="text-xs font-bold text-[#111827]">
                    Where does it apply?
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="bg-[#0E5A44] text-white text-[10px] font-mono font-bold px-3 py-1 rounded-lg">
                      Regulated service
                    </span>
                    <span className="bg-[#F6F4EF] text-[#6B7280] text-[10px] font-mono font-bold px-3 py-1 rounded-lg border border-black/5">
                      Advisory service
                    </span>
                  </div>
                </div>

                {/* Content Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono font-bold text-[#6B7280] uppercase tracking-wider mb-1">
                      WHAT CREDENTIAL MEANS
                    </span>
                    <p className="text-xs text-[#374151] leading-relaxed">
                      A defined credential was checked for the scope shown.
                    </p>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono font-bold text-[#6B7280] uppercase tracking-wider mb-1">
                      DOES NOT MEAN
                    </span>
                    <p className="text-xs text-[#374151] leading-relaxed">
                      That it applies in every jurisdiction.
                    </p>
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
