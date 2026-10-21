import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface VerificationRow {
  title: string;
  subtitle: string;
  badge: {
    label: string;
    type: "current" | "contextual" | "not-established";
  };
}

const VERIFICATION_ROWS: VerificationRow[] = [
  {
    title: "Identity checked",
    subtitle: "Individual · [market] · checked [date]",
    badge: {
      label: "Current",
      type: "current",
    },
  },
  {
    title: "Credential checked",
    subtitle: "[Credential type] · current until [date]",
    badge: {
      label: "Current",
      type: "current",
    },
  },
  {
    title: "Eligibility status",
    subtitle: "[Service] in [jurisdiction] only",
    badge: {
      label: "Contextual",
      type: "contextual",
    },
  },
  {
    title: "Professional standing",
    subtitle: "Source not available for this context",
    badge: {
      label: "Not established",
      type: "not-established",
    },
  },
] as const;

export default function BuyerPublicInterpretation() {
  return (
    <section
      id="buyer-public-interpretation"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Interactive Example Projection Card */}
        <div className="lg:col-span-6 relative w-full">
          <div className="bg-white rounded-[32px] border border-black/10 p-6 sm:p-8 shadow-lg flex flex-col justify-between">
            {/* Profile Header */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-black/5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-black/10 bg-gray-200">
                <Image
                  src="/images/verify/13.png"
                  alt="Example professional profile picture"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                  Example professional
                </h3>
                <span className="text-xs text-[#6B7280] font-normal block">
                  Public profile · example projection
                </span>
              </div>
            </div>

            {/* Verification Rows List */}
            <div className="flex flex-col gap-3 mb-6">
              {VERIFICATION_ROWS.map((row, index) => (
                <div
                  key={index}
                  className="bg-white border border-black/10 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-2xs"
                >
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-bold text-[#111827]">
                      {row.title}
                    </span>
                    <span className="text-[11px] text-[#6B7280] font-normal">
                      {row.subtitle}
                    </span>
                  </div>

                  {/* Badges */}
                  {row.badge.type === "current" && (
                    <span className="inline-flex items-center gap-1 bg-[#E1EDE8] text-[#0E5A44] border border-[#C5DED5] text-[10px] font-bold px-3 py-1 rounded-full uppercase font-mono shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>{row.badge.label}</span>
                    </span>
                  )}

                  {row.badge.type === "contextual" && (
                    <span className="bg-gray-100 text-[#374151] border border-black/10 text-[10px] font-bold px-3 py-1 rounded-full uppercase font-mono shrink-0">
                      {row.badge.label}
                    </span>
                  )}

                  {row.badge.type === "not-established" && (
                    <span className="bg-gray-50 text-[#6B7280] border border-black/10 text-[10px] font-bold px-3 py-1 rounded-full uppercase font-mono shrink-0">
                      {row.badge.label}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Footer Disclaimer */}
            <p className="text-[11px] text-[#9CA3AF] font-normal">
              No raw documents, numbers or reviewer notes are ever shown.
            </p>
          </div>
        </div>

        {/* Right Column: Heading & Description */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                BUYER & PUBLIC INTERPRETATION
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] mb-6">
              Status and scope{" "}
              <span className="text-[#0E5A44]">— nothing more.</span>
            </h2>

            {/* Subtitle Paragraph */}
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-8 font-normal max-w-xl">
              Verification owns the process and status. Trust Profile owns the
              public trust summary. Trust & Safety owns the public methodology —
              no page copies the others.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button className="bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs">
              View trust details
            </button>
            <button className="bg-white hover:bg-gray-50 border border-black/15 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs">
              Verification standards
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
