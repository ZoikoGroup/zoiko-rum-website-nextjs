import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface StatusCardRow {
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeType: "current" | "contextual" | "not-established";
}

const VERIFICATION_ROWS: StatusCardRow[] = [
  {
    title: "Identity checked",
    subtitle: "Individual · [market] · [date]",
    badgeLabel: "Current",
    badgeType: "current",
  },
  {
    title: "[Exact credential name]",
    subtitle: "Issuing source · [jurisdiction] · current until [date]",
    badgeLabel: "Current",
    badgeType: "current",
  },
  {
    title: "Service eligibility",
    subtitle: "[Service] in [jurisdiction] only",
    badgeLabel: "Contextual",
    badgeType: "contextual",
  },
  {
    title: "Professional standing",
    subtitle: "Source not available here",
    badgeLabel: "Not established",
    badgeType: "not-established",
  },
] as const;

const CHECKLIST_ITEMS = [
  "Firms and individuals stay separate — no inherited credentials.",
  "Audit support is not automatically an independent or statutory audit.",
  "Transactions don't imply securities or investment-advisory authority.",
] as const;

export default function VerificationCredentialScope() {
  return (
    <section
      id="verification-credential-scope"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Card with Profile Info and Verification Status Rows */}
          <div className="lg:col-span-6 relative">
            <div className="w-full bg-white rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-6">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-100 border border-black/10 shrink-0">
                  <Image
                    src="/images/tech/11.png"
                    alt="Example professional profile avatar"
                    fill
                    sizes="48px"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="flex flex-col">
                  <h3 className="text-base font-bold text-[#111827]">
                    Example professional
                  </h3>
                  <p className="text-xs font-mono text-[#6B7280]">
                    Accounting · Individual · Illustrative
                  </p>
                </div>
              </div>

              {/* Status Rows */}
              <div className="flex flex-col gap-3">
                {VERIFICATION_ROWS.map((row, index) => (
                  <div
                    key={index}
                    className="rounded-2xl p-4 border border-black/10 flex items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-0.5">
                      <h4 className="text-xs sm:text-sm font-bold text-[#111827]">
                        {row.title}
                      </h4>
                      <p className="text-[10.5px] font-mono text-[#6B7280]">
                        {row.subtitle}
                      </p>
                    </div>

                    {/* Badge Pill */}
                    {row.badgeType === "current" && (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5 shrink-0">
                        {row.badgeLabel}
                      </span>
                    )}
                    {row.badgeType === "contextual" && (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-white text-[#4B5563] border border-black/10 shadow-2xs shrink-0">
                        {row.badgeLabel}
                      </span>
                    )}
                    {row.badgeType === "not-established" && (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-white text-[#6B7280] border border-black/10 shadow-2xs shrink-0">
                        {row.badgeLabel}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Title, Description & Checklist */}
          <div className="lg:col-span-6 flex flex-col items-start justify-center">
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                VERIFICATION & CREDENTIAL SCOPE
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              See what was checked,{" "}
              <span className="text-[#0E5A44]">its scope and currentness.</span>
            </h2>

            {/* Paragraph Body */}
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mb-8 max-w-xl">
              Verification does not guarantee suitability, professional quality
              or authorization for every service or jurisdiction. Credentials
              are shown by exact name — equivalence is never inferred.
            </p>

            {/* Checklist Card */}
            <div className="w-full bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-3.5">
              {CHECKLIST_ITEMS.map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E1EDE8] border border-black/5 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#0E5A44] stroke-[3]" />
                  </div>
                  <p className="text-xs sm:text-[12.5px] text-[#374151] font-medium leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
