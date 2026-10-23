import React from "react";
import Image from "next/image";

interface CredentialCheckRow {
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeBg: string;
  badgeText: string;
}

const CREDENTIAL_ROWS: CredentialCheckRow[] = [
  {
    title: "Identity checked",
    subtitle: "Individual · [market] · [date]",
    badgeLabel: "Current",
    badgeBg: "bg-[#E1EDE8]",
    badgeText: "text-[#0E5A44]",
  },
  {
    title: "[Exact certification name]",
    subtitle: "Issuer · current until [date]",
    badgeLabel: "Current",
    badgeBg: "bg-[#E1EDE8]",
    badgeText: "text-[#0E5A44]",
  },
  {
    title: "[Skill evidence]",
    subtitle: "Source-backed portfolio item",
    badgeLabel: "Self-declared",
    badgeBg: "",
    badgeText: "text-[#6B7280]",
  },
  {
    title: "Security clearance",
    subtitle: "Not established on ZoikoRum",
    badgeLabel: "Not established",
    badgeBg: "",
    badgeText: "text-[#6B7280]",
  },
] as const;

export default function TechnologyVerificationCredentialScope() {
  return (
    <section
      id="verification-scope"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: White Profile & Verification Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-xl flex flex-col gap-6">
              {/* Professional Profile Header */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-black/10 bg-gray-100">
                  <Image
                    src="/images/tech/11.png"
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
                    Cloud · Individual · Illustrative
                  </p>
                </div>
              </div>

              {/* Verification & Credential Rows */}
              <div className="flex flex-col gap-3">
                {CREDENTIAL_ROWS.map((row, index) => (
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

          {/* Right Column: Text & Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Section Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                VERIFICATION & CREDENTIAL SCOPE
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[52px] lg:text-[56px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              See what was checked,{" "}
              <span className="text-[#0E5A44]">its scope and currentness.</span>
            </h2>

            {/* Paragraph Description */}
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal max-w-xl">
              Verification does not guarantee technical suitability, code
              quality, security, model accuracy or successful delivery.
              Certifications show exact names and issuers — equivalence is never
              inferred, and a vendor certification isn’t a vendor partnership.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
