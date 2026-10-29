"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface AuthorityDomain {
  id: string;
  number: string;
  label: string;
  guidanceMayExplain: string;
  doesNotMean: string;
}

const AUTHORITY_DOMAINS: AuthorityDomain[] = [
  {
    id: "contracts",
    number: "01",
    label: "Contracts / SOW",
    guidanceMayExplain:
      "How an authorized technical flow relates to source-owned contract state.",
    doesNotMean:
      "Technical integration grants authority to create or approve a binding contract.",
  },
  {
    id: "approvals",
    number: "02",
    label: "Approvals",
    guidanceMayExplain:
      "How technical status updates reflect milestone or review sign-off from authoritative services.",
    doesNotMean:
      "Technical integration replaces authorized reviewer sign-off or governance workflows.",
  },
  {
    id: "payments",
    number: "03",
    label: "Payments",
    guidanceMayExplain:
      "How API telemetry reports funding release or ledger-backed payment states.",
    doesNotMean:
      "Technical integration authorizes fund transfer or bypasses payment protection safeguards.",
  },
  {
    id: "verification",
    number: "04",
    label: "Verification",
    guidanceMayExplain:
      "How verification statuses and badges are requested and parsed within an app.",
    doesNotMean:
      "Technical integration constitutes independent background screening or legal certification.",
  },
  {
    id: "disputes",
    number: "05",
    label: "Disputes",
    guidanceMayExplain:
      "How case status changes are notified within formal resolution pathway APIs.",
    doesNotMean:
      "Technical integration resolves contested claims or replaces formal arbitration procedures.",
  },
  {
    id: "records",
    number: "06",
    label: "Records",
    guidanceMayExplain:
      "How telemetry and audit logs append engagement history across repositories.",
    doesNotMean:
      "Technical integration serves as the sole authoritative archive for compliance records.",
  },
  {
    id: "enterprise",
    number: "07",
    label: "Enterprise policy",
    guidanceMayExplain:
      "How policy synchronization signals reach configured organization units.",
    doesNotMean:
      "Technical integration overrides organizational governance or strict data access boundaries.",
  },
];

export default function IntegrationAuthoritySection() {
  const [activeDomainId, setActiveDomainId] = useState<string>("contracts");

  const currentDomain =
    AUTHORITY_DOMAINS.find((d) => d.id === activeDomainId) ||
    AUTHORITY_DOMAINS[0];

  return (
    <section
      id="integration-vs-business-authority"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              INTEGRATION VS BUSINESS AUTHORITY
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-xl">
            Completing an integration <br />
            <span className="text-[#0E5A44]">is not authority.</span>
          </h2>
        </div>

        {/* Master Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Domain Selector List (01 to 07) */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {AUTHORITY_DOMAINS.map((domain) => {
              const isActive = activeDomainId === domain.id;

              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveDomainId(domain.id)}
                  className={`flex items-center justify-between w-full px-5 py-3.5 rounded-2xl border text-xs sm:text-sm transition-all cursor-pointer ${
                    isActive
                      ? "bg-white text-[#111827] border-[#0E5A44] ring-1 ring-[#0E5A44] shadow-sm font-bold"
                      : "text-[#6B7280] border-black/10 hover:border-black/20 hover:text-[#111827]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? "text-[#0E5A44] font-bold" : "text-gray-400"
                      }`}
                    >
                      {domain.number}
                    </span>
                    <span className="tracking-tight">{domain.label}</span>
                  </div>

                  {isActive && (
                    <ArrowRight className="w-4 h-4 text-[#0E5A44]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Image Preview Card with Overlay Guidance & Does Not Mean Boxes */}
          <div className="lg:col-span-8 relative w-full aspect-[16/10] sm:min-h-[500px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 flex flex-col justify-end p-6 sm:p-8">
            <Image
              src="/images/int/10.png"
              alt="Team collaborating in workspace discussing integration boundaries and business authority"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
              priority
            />

            {/* Dark Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Bottom Floating Dual Cards: GUIDANCE MAY EXPLAIN vs WHAT IT DOES NOT MEAN */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Guidance May Explain Box */}
              <div className="bg-[#FAF9F6]/95 backdrop-blur-md rounded-2xl p-5 border border-black/10 shadow-lg flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                  GUIDANCE MAY EXPLAIN
                </span>
                <p className="text-xs sm:text-[13px] text-[#111827] font-medium leading-relaxed uppercase">
                  {currentDomain.guidanceMayExplain}
                </p>
              </div>

              {/* Does Not Mean Box */}
              <div className="bg-[#0F151B]/90 backdrop-blur-md rounded-2xl p-5 border border-white/15 shadow-lg flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase">
                  WHAT IT DOES NOT MEAN
                </span>
                <p className="text-xs sm:text-[13px] text-gray-200 font-normal leading-relaxed uppercase">
                  {currentDomain.doesNotMean}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
