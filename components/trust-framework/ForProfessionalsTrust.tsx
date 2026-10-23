import React from "react";
import Image from "next/image";
import Link from "next/link";

interface StatusRow {
  label: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  subtitle?: string;
}

const STATUS_ROWS: StatusRow[] = [
  {
    label: "Identity",
    badgeText: "✓ Current",
    badgeBg: "bg-[#E1EDE8]",
    badgeColor: "text-[#0E5A44]",
  },
  {
    label: "Credential",
    badgeText: "Expired / stale",
    badgeBg: "bg-[#F5ECE0]",
    badgeColor: "text-[#855B14]",
    subtitle: "Next: renew in Professional Verification",
  },
  {
    label: "Reputation",
    badgeText: "Not evaluated",
    badgeBg: "bg-[#F6F4EF]",
    badgeColor: "text-[#6B7280]",
    subtitle: "No marketplace history yet",
  },
] as const;

export default function ForProfessionalsTrust() {
  return (
    <section
      id="for-professionals-trust"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Floating Card Right-Aligned & Overlapping Outside */}
          <div className="lg:col-span-6 relative pr-0 sm:pr-8 lg:pr-12">
            <div className="relative w-full rounded-[36px] overflow-hidden min-h-[440px] sm:min-h-[480px] shadow-md border border-black/10 bg-gray-100 flex flex-col justify-end">
              {/* Background Image */}
              <Image
                src="/images/trust/4.png"
                alt="Professionals working in an office environment"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Floating Trust Card Positioned Right & Extending Outside Image */}
            <div className="relative lg:absolute bottom-6 right-0 lg:-right-6 z-10 w-full sm:w-[320px] bg-white/95 backdrop-blur-md rounded-[24px] p-5 border border-black/10 shadow-2xl flex flex-col gap-4 mt-4 lg:mt-0">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                YOUR VISIBLE TRUST · EXAMPLE
              </span>

              <div className="flex flex-col gap-3">
                {STATUS_ROWS.map((row, index) => (
                  <div
                    key={index}
                    className="flex flex-col border-b border-black/5 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#111827]">
                        {row.label}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-black/5 ${row.badgeBg} ${row.badgeColor}`}
                      >
                        {row.badgeText}
                      </span>
                    </div>
                    {row.subtitle && (
                      <span className="text-[10px] font-mono text-[#6B7280] mt-1">
                        {row.subtitle}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Title, Guardrail Boxes & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center items-start">
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FOR PROFESSIONALS & FIRMS
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-8">
              See the trust information buyers can rely on —{" "}
              <span className="text-[#0E5A44]">
                and where to resolve an issue.
              </span>
            </h2>

            {/* Scope Callout Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              {/* YOU SEE Box */}
              <div className="bg-[#E1EDE8] p-5 rounded-2xl border border-black/5 flex flex-col gap-1.5">
                <span className="text-[10px] font-mono font-bold text-[#0E5A44] uppercase tracking-wider">
                  YOU SEE
                </span>
                <p className="text-xs text-[#374151] leading-relaxed font-normal">
                  Your visible trust dimensions, their currentness and supported
                  next actions.
                </p>
              </div>

              {/* YOU NEVER SEE Box */}
              <div className="bg-white p-5 rounded-2xl border border-black/10 shadow-2xs flex flex-col gap-1.5">
                <span className="text-[10px] font-mono font-bold text-[#6B7280] uppercase tracking-wider">
                  YOU NEVER SEE
                </span>
                <p className="text-xs text-[#374151] leading-relaxed font-normal">
                  A buyer’s private policy or internal risk logic.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="/become-a-professional"
                className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
              >
                Become a Professional
              </Link>

              <Link
                href="/request-correction"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#111827] border border-black/10 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
              >
                Request a correction
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
