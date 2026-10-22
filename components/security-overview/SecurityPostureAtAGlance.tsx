import React from "react";

interface SecurityClaimCard {
  chipLabel: string;
  chipBg: string;
  chipText: string;
  title: string;
  description: string;
  neverInferText: string;
}

const SECURITY_CLAIM_CARDS: SecurityClaimCard[] = [
  {
    chipLabel: "Confirmed current",
    chipBg: "bg-[#E1EDE8]",
    chipText: "text-[#0E5A44]",
    title: "Source supports the exact public statement for stated scope.",
    description: "Neutral text label + source and currentness.",
    neverInferText: "Certification, universal coverage or zero risk.",
  },
  {
    chipLabel: "Limited scope",
    chipBg: "bg-[#F5ECE0]",
    chipText: "text-[#855B14]",
    title: "True only for a bounded product, environment, feature or market.",
    description: "Visible scope chip + details.",
    neverInferText: "Platform-wide coverage.",
  },
  {
    chipLabel: "In progress / not claimed",
    chipBg: "bg-[#F6F4EF]",
    chipText: "text-[#6B7280]",
    title: "Evidence doesn't yet support a public positive claim.",
    description: "Neutral status, no roadmap promise.",
    neverInferText: "A future date or completion guarantee.",
  },
  {
    chipLabel: "Not publicly evidenced",
    chipBg: "bg-[#F6F4EF]",
    chipText: "text-[#6B7280]",
    title: "Evidence may exist but isn't available to this viewer.",
    description: "Lock/info treatment; safe next step.",
    neverInferText: "Failure or absence of the control.",
  },
  {
    chipLabel: "Source unavailable",
    chipBg: "bg-[#FCE8E6]",
    chipText: "text-[#A83232]",
    title: "The current source couldn't be resolved.",
    description: "Unavailable state; no positive fallback.",
    neverInferText: "Pass or fail.",
  },
  {
    chipLabel: "Not applicable",
    chipBg: "bg-[#F6F4EF]",
    chipText: "text-[#6B7280]",
    title: "The control doesn't apply to this scope.",
    description: "Neutral N/A + reason where safe.",
    neverInferText: "A security weakness.",
  },
] as const;

export default function SecurityPostureAtAGlance() {
  return (
    <section
      id="security-claims"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SECURITY POSTURE AT A GLANCE
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-2xl">
              Security claims{" "}
              <span className="text-[#0E5A44]">should stay specific.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            A security statement is useful only when its scope and currentness
            are clear. Each published claim connects to its authoritative owner
            and evidence path — never one unexplained “secure” badge.
          </p>
        </div>

        {/* 6 Column Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
          {SECURITY_CLAIM_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-5 border border-black/10 shadow-2xs flex flex-col justify-between"
            >
              <div>
                {/* Chip Badge */}
                <div className="inline-block mb-4">
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${card.chipBg} ${card.chipText}`}
                  >
                    {card.chipLabel}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-xs font-bold text-[#111827] leading-snug mb-3">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-[11px] text-[#6B7280] leading-relaxed font-normal mb-6">
                  {card.description}
                </p>
              </div>

              {/* Bottom "NEVER INFER" Section with Dashed Top Divider */}
              <div className="pt-3 border-t border-dashed border-black/15">
                <span className="text-[9px] font-bold tracking-widest text-[#855B14] uppercase font-mono block mb-1">
                  NEVER INFER
                </span>
                <span className="text-[10.5px] text-[#4B5563] leading-tight block">
                  {card.neverInferText}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
