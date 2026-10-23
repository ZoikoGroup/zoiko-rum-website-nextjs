import React from "react";
import Image from "next/image";
import Link from "next/link";

interface VerificationRow {
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeBg: string;
  badgeText: string;
}

const VERIFICATION_ROWS: VerificationRow[] = [
  {
    title: "Identity checked",
    subtitle: "Individual · [market] · [date]",
    badgeLabel: "Current",
    badgeBg: "bg-[#E1EDE8]",
    badgeText: "text-[#0E5A44]",
  },
  {
    title: "Credential checked",
    subtitle: "[Credential] · [Jurisdiction A] · until [date]",
    badgeLabel: "Current",
    badgeBg: "bg-[#E1EDE8]",
    badgeText: "text-[#0E5A44]",
  },
  {
    title: "Eligibility",
    subtitle: "[Service] in [Jurisdiction B]",
    badgeLabel: "Not established",
    badgeBg: "bg-[#FFFFFF]",
    badgeText: "text-[#6B7280]",
  },
  {
    title: "Evidence",
    subtitle: "Documents and scans are never public",
    badgeLabel: "Protected",
    badgeBg: "bg-[#FFFFFFF]",
    badgeText: "text-[#6B7280]",
  },
] as const;

export default function ForBuyers() {
  return (
    <section
      id="for-buyers"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: White Card with Profile & Verification Rows */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-xl flex flex-col gap-6">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-black/10 bg-gray-100">
                  <Image
                    src="/images/prof/6.png"
                    alt="Example professional portrait"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-base font-bold text-[#111827]">
                    Example professional
                  </h3>
                  <p className="text-xs text-[#6B7280] font-mono">
                    Buyer view · illustrative
                  </p>
                </div>
              </div>

              {/* Verification Rows */}
              <div className="flex flex-col gap-3">
                {VERIFICATION_ROWS.map((row, index) => (
                  <div
                    key={index}
                    className="rounded-2xl p-4 border border-black/10 flex items-center justify-between gap-4"
                  >
                    <div className="flex flex-col">
                      <span className="text-xs sm:text-sm font-bold text-[#111827] mb-0.5">
                        {row.title}
                      </span>
                      <span className="text-[11px] text-[#6B7280] font-mono">
                        {row.subtitle}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full shrink-0 border border-black/5 ${row.badgeBg} ${row.badgeText}`}
                    >
                      {row.badgeLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Text & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center items-start">
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FOR BUYERS
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-4xl sm:text-[52px] lg:text-[56px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Use verification as evidence{" "}
              <span className="text-[#0E5A44]">
                — not a substitute for judgment.
              </span>
            </h2>

            {/* Paragraph Description */}
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal max-w-xl mb-8">
              See the approved dimensions relevant to a profile and what they
              mean, without access to sensitive evidence. You remain responsible
              for assessing suitability and engagement-specific requirements.
            </p>

            {/* CTA Button */}
            <Link
              href="/find-professionals"
              className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
            >
              Find Professionals
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
