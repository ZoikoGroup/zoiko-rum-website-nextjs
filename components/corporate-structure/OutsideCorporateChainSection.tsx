"use client";

import React from "react";
import Image from "next/image";

interface ProviderCard {
  tag: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const PROVIDER_CARDS: ProviderCard[] = [
  {
    tag: "PROFILES",
    title: "Trust states",
    description: "Verification routes to Trust & Safety — not this page.",
    imageSrc: "/images/corporate/11.png",
    imageAlt: "Verified independent professional profile photo",
  },
  {
    tag: "CONTRACTS",
    title: "Applicable agreement",
    description: "The relevant agreement governs each relationship.",
    imageSrc: "/images/webhooks/2.png",
    imageAlt: "Professional managing work setup and contract documentation",
  },
  {
    tag: "CAREERS",
    title: "Separate from participation",
    description: "Corporate employment is separate from marketplace work.",
    imageSrc: "/images/corporate/13.png",
    imageAlt:
      "Team members in discussion representing corporate vs marketplace engagement",
  },
  {
    tag: "SUPPORT",
    title: "Separate routes",
    description: "Provider support routes separately where appropriate.",
    imageSrc: "/images/corporate/14.png",
    imageAlt: "Workspace setup showing independent provider support pathways",
  },
];

export default function OutsideCorporateChainSection() {
  return (
    <section
      id="outside-corporate-chain"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                INDEPENDENT PROFESSIONALS &amp; FIRMS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Outside the corporate <br />
              chain <span className="text-[#0E5A44]">— by design.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-md leading-relaxed">
            Professional services offered through the marketplace are delivered
            by independent professionals or professional-services organizations,
            subject to applicable engagement terms.
          </p>
        </div>

        {/* Dashed Border "MARKETPLACE PROVIDERS ZONE" Container */}
        <div className="relative rounded-[32px] border border-dashed border-black/20 p-6 sm:p-8 flex flex-col gap-6 bg-[#FCFBF9]">
          {/* Section Badge Floating on Top Left */}
          <div className="absolute -top-3 left-8 bg-[#F7F5F0] px-3">
            <span className="font-mono text-[10px] font-bold tracking-widest text-[#6B7280] uppercase">
              MARKETPLACE PROVIDERS ZONE
            </span>
          </div>

          {/* 4-Column Image Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch pt-2">
            {PROVIDER_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-[24px] aspect-[6/5] bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-end p-5 group"
              >
                {/* Background Image */}
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />

                {/* Dark Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* Card Content Overlay */}
                <div className="relative z-10 flex flex-col gap-1.5 text-white">
                  <span className="font-mono text-[9.5px] font-bold tracking-widest text-[#9ED6CF] uppercase">
                    {card.tag}
                  </span>

                  <h3 className="text-base font-bold text-white leading-tight">
                    {card.title}
                  </h3>

                  <p className="text-xs text-gray-300 font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Callout Banner Box */}
          <div className="bg-[#FEF3C7]/80 border border-amber-200/90 rounded-2xl p-4 sm:p-5 text-xs sm:text-[13px] text-[#92400E] font-normal leading-relaxed">
            Marketplace professionals are generally independent third parties or
            members of professional-services organizations unless a specific
            relationship is expressly stated otherwise.
          </div>
        </div>
      </div>
    </section>
  );
}
