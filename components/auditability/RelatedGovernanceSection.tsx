"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface RelatedGovernanceCard {
  number: string;
  title: string;
  description: string;
  badgeLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  isCurrent?: boolean;
}

const RELATED_GOVERNANCE_CARDS: RelatedGovernanceCard[] = [
  {
    number: "01",
    title: "Governance Model",
    description: "How authority, policy and evidence relate.",
    badgeLabel: "Live",
    href: "/governance/model",
    imageSrc: "/images/ethics/20.png",
    imageAlt: "Executive working on governance model framework",
  },
  {
    number: "02",
    title: "Policy Engine",
    description: "Organization rules and evaluation.",
    badgeLabel: "Live",
    href: "/governance/policy-engine",
    imageSrc: "/images/ethics/21.png",
    imageAlt: "Analyst evaluating organization policy rules and requirements",
  },
  {
    number: "03",
    title: "AI Transparency",
    description: "Where AI assists — and who decides.",
    badgeLabel: "Live",
    href: "/governance/ai-transparency",
    imageSrc: "/images/ethics/22.png",
    imageAlt: "Workstation interface showing AI transparency controls",
  },
  {
    number: "04",
    title: "Ethics & Code of Conduct",
    description: "Expected conduct across the marketplace.",
    badgeLabel: "Live",
    href: "#principles",
    imageSrc: "/images/ethics/23.png",
    imageAlt: "Team consulting on marketplace ethics and standards",
  },
  {
    number: "05",
    title: "Auditability",
    description: "Trace actions to their source.",
    badgeLabel: "You are here",
    href: "/governance/auditability",
    imageSrc: "/images/ethics/24.png",
    imageAlt: "Corporate venue exterior representing permissioned auditability",
    isCurrent: true,
  },
];

export default function RelatedGovernanceSection() {
  return (
    <section
      id="related-governance"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              GOVERNANCE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Related <span className="text-[#0E5A44]">governance.</span>
          </h2>
        </div>

        {/* 5-Column Bento Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
          {RELATED_GOVERNANCE_CARDS.map((card) => (
            <Link
              key={card.number}
              href={card.href}
              className={`group relative overflow-hidden rounded-[28px] min-h-[380px] sm:min-h-[420px] bg-gray-900 border transition-all flex flex-col justify-between ${
                card.isCurrent
                  ? "border-[#0E5A44] ring-2 ring-[#0E5A44]/80 shadow-[0_4px_20px_#0E5A442A]"
                  : "border-black/10 hover:border-black/30 shadow-[0_4px_16px_#0000001A]"
              }`}
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30 group-hover:via-black/70 transition-colors" />

              {/* Card Content Stack */}
              <div className="relative z-10 p-6 flex flex-col justify-between h-full gap-12">
                {/* Top Number */}
                <div>
                  <span className="font-mono text-xs font-bold tracking-widest text-[#34D1BF]">
                    {card.number}
                  </span>
                </div>

                {/* Bottom Title, Description & Badge Pill */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-base font-bold text-white leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>

                  {/* Badge Pill */}
                  <div className="pt-2">
                    {card.isCurrent ? (
                      <span className="inline-block px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold bg-[#E6F4F1] text-[#0E5A44] border border-[#34D1BF]/40 backdrop-blur-md">
                        {card.badgeLabel}
                      </span>
                    ) : (
                      <span className="inline-block px-3.5 py-1.5 rounded-full text-[11px] font-mono font-medium bg-[#E6F4F1]/90 text-[#0E5A44] border border-[#34D1BF]/30 backdrop-blur-md group-hover:bg-[#E6F4F1] transition-colors">
                        {card.badgeLabel}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
