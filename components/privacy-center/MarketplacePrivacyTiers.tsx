"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface PrivacyTierCard {
  tag: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const PRIVACY_TIER_CARDS: PrivacyTierCard[] = [
  {
    tag: "PUBLIC",
    title: "Profile fields",
    description:
      "Approved marketplace profile information and verification summaries.",
    linkText: "Availability & Services →",
    href: "/availability-services",
    imageSrc: "/images/priv/12.png",
    imageAlt:
      "Individual representing public marketplace profile fields and trust signals",
  },
  {
    tag: "PARTICIPANTS",
    title: "Engagement records",
    description:
      "Contracts, milestones and messages — visible to the engagement only.",
    linkText: "Records & Exports →",
    href: "/records-and-exports",
    imageSrc: "/images/priv/13.png",
    imageAlt:
      "Engagement participants reviewing shared contract and milestone records on laptops",
  },
  {
    tag: "RESTRICTED",
    title: "Evidence, disputes, reports, payments",
    description:
      "Controlled by specialist systems — never exposed through Privacy Center.",
    linkText: "Data Protection →",
    href: "/data-protection",
    imageSrc: "/images/priv/14.png",
    imageAlt:
      "Restricted environment representing dispute, evidence, and payment records",
  },
] as const;

export default function MarketplacePrivacyTiers() {
  return (
    <section
      id="marketplace-privacy-tiers"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              MARKETPLACE PRIVACY
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Public, shared and restricted <br />
            information <span className="text-[#0E5A44]">stay distinct.</span>
          </h2>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRIVACY_TIER_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="relative w-full rounded-[32px] overflow-hidden min-h-[440px] sm:min-h-[480px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group"
            >
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority={idx === 0}
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

              {/* Content Container */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                  {card.tag}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-8">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="text-xs font-mono font-semibold text-white group-hover:text-[#9ED6CF] transition-colors inline-flex items-center gap-1"
                >
                  {card.linkText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
