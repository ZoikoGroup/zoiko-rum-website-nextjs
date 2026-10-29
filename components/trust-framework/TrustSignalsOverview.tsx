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
    subtitle: "[Credential] · current until [date]",
    badgeLabel: "Current",
    badgeBg: "bg-[#E1EDE8]",
    badgeText: "text-[#0E5A44]",
  },
  {
    title: "Eligibility",
    subtitle: "[Service] in [jurisdiction]",
    badgeLabel: "Expired / stale",
    badgeBg: "bg-[#F5ECE0]",
    badgeText: "text-[#855B14]",
  },
] as const;

export default function TrustSignalsOverview() {
  return (
    <section
      id="trust-signals-overview"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top Section: Profile Verification Preview & Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: White Card Profile Verification Preview */}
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
                    Individual · illustrative
                  </p>
                </div>
              </div>

              {/* Verification Dimension Rows */}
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

          {/* Right Column: Title, Body Text & Action Button */}
          <div className="lg:col-span-6 flex flex-col justify-center items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                PROFESSIONAL VERIFICATION
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] max-w-xl lg:text-[56px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Know what was checked{" "}
              <span className="text-[#0E5A44]">— and what was not.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal max-w-xl mb-8">
              “Vetted” means defined verification or eligibility checks relevant
              to the professional, service or marketplace status. A verified
              identity is not the same as a verified credential or service
              eligibility.
            </p>

            <Link
              href="/verification"
              className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
            >
              Explore Professional Verification
            </Link>
          </div>
        </div>

        {/* Bottom Section: 2 Image Overlay Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Reviews & Reputation */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[420px] shadow-md border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            <Image
              src="/images/trust/1.png"
              alt="Team discussing project reviews around computer screen"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-2">
                REVIEWS & REPUTATION
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                Experience signals complement verification — they don’t replace
                it.
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                Interpreted with their own recency and methodology. No
                fabricated ratings or synthetic stars.
              </p>

              <Link
                href="/reviews-reputation"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-xs"
              >
                Reviews & Reputation
              </Link>
            </div>
          </div>

          {/* Card 2: Shown as Unavailable */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[420px] shadow-md border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            <Image
              src="/images/trust/7.png"
              alt="Diverse team examining data on a monitor"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-2">
                REPUTATION UNAVAILABLE?
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                Shown as unavailable — not as risk.
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                If review data can’t be retrieved, the framework says so instead
                of inferring anything about the professional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
