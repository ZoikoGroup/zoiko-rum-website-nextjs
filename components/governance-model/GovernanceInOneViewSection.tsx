"use client";

import React from "react";
import Image from "next/image";

interface GovernanceStepCard {
  number: string;
  title: string;
  question: string;
  footerText: string;
  imageSrc: string;
  imageAlt: string;
}

const GOVERNANCE_STEPS: GovernanceStepCard[] = [
  {
    number: "01",
    title: "Source truth",
    question: "What facts or states are current?",
    footerText: "Verification, contracts, milestones, payment, security, legal",
    imageSrc: "/images/gov/2.png",
    imageAlt: "Executive verifying source truth data at desk",
  },
  {
    number: "02",
    title: "Scope",
    question: "Who, what, where and when does it apply to?",
    footerText:
      "Subject, service, engagement, organization, jurisdiction, version",
    imageSrc: "/images/gov/3.png",
    imageAlt: "Overhead view of professional mapping out engagement scope",
  },
  {
    number: "03",
    title: "Policy context",
    question: "What requirements apply?",
    footerText: "Policy Engine / authorized organization policy",
    imageSrc: "/images/gov/4.png",
    imageAlt: "Compliance officer evaluating policy context documents",
  },
  {
    number: "04",
    title: "Authority",
    question: "Who can decide, approve or override?",
    footerText: "Approvals / source-defined roles",
    imageSrc: "/images/gov/5.png",
    imageAlt: "Designated authority making an engagement decision",
  },
  {
    number: "05",
    title: "Decision / action state",
    question: "What happened, or what is required next?",
    footerText: "Source-owned engagement or domain state",
    imageSrc: "/images/gov/6.png",
    imageAlt: "Stakeholders discussing decision and action state",
  },
  {
    number: "06",
    title: "Evidence",
    question: "What source, version, actor and action support it?",
    footerText: "Auditability / Records & Exports",
    imageSrc: "/images/gov/7.png",
    imageAlt: "Auditor examining recorded audit trails and exports",
  },
];

export default function GovernanceInOneViewSection() {
  return (
    <section
      id="governance-in-one-view"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                GOVERNANCE IN ONE VIEW
              </span>
            </div>

            <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Six questions every <br />
              governed decision <br />
              <span className="text-[#0E5A44]">should be able to answer.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-sm leading-relaxed lg:text-right">
            A conceptual sequence — not a synchronous pipeline. No single
            backend service performs every step.
          </p>
        </div>

        {/* 6-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
          {GOVERNANCE_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-[24px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between group"
            >
              {/* Top Image Container */}
              <div className="relative w-full aspect-[4/3] bg-gray-900 overflow-hidden">
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Bottom Content Box */}
              <div className="p-4 flex flex-col justify-between gap-4 grow">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#34D1BF] uppercase">
                    {step.number}
                  </span>

                  <h3 className="text-sm font-bold text-[#111827] leading-tight">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#4B5563] leading-snug font-normal">
                    {step.question}
                  </p>
                </div>

                {/* Footer Dotted Divider & Subtext */}
                <div className="pt-3 border-t border-dashed border-black/15">
                  <p className="text-[10px] text-gray-400 font-mono leading-tight">
                    {step.footerText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
