"use client";

import React from "react";
import Image from "next/image";

interface AssetCard {
  title: string;
  description: string;
  guidanceText: string;
  buttonText: string;
  hasImage: boolean;
  imageSrc?: string;
  imageAlt?: string;
  imageBgClass?: string;
  logoText?: string;
  logoTextColor?: string;
}

const ASSET_CARDS: AssetCard[] = [
  {
    title: "Logo · light background",
    description: "Primary wordmark for light backgrounds.",
    guidanceText: "Usage guidance shown with the file · no alteration",
    buttonText: "Download when approved",
    hasImage: false,
    imageBgClass: "bg-[#EFECE6]",
    logoText: "zoikorum",
    logoTextColor: "text-[#0E5A44]",
  },
  {
    title: "Logo · dark background",
    description: "Reversed wordmark for dark backgrounds.",
    guidanceText: "Trademark use per brand guidance",
    buttonText: "Download when approved",
    hasImage: false,
    imageBgClass: "bg-[#0B0F13]",
    logoText: "zoikorum",
    logoTextColor: "text-white",
  },
  {
    title: "Approved photography",
    description: "Editorial imagery cleared for media use.",
    guidanceText: "Rights and credit line per asset record",
    buttonText: "Download when approved",
    hasImage: true,
    imageSrc: "/images/corporate/9.png",
    imageAlt:
      "Approved photography meeting room interior with modern furniture",
  },
  {
    title: "Fact sheet",
    description: "The verified facts above, as a single sheet.",
    guidanceText: "Same registry · same review date",
    buttonText: "Download when approved",
    hasImage: true,
    imageSrc: "/images/webhooks/2.png",
    imageAlt: "Fact sheet document review setup on wooden desk workspace",
  },
];

export default function ApprovedAssetsSection() {
  return (
    <section
      id="media-resources"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                MEDIA RESOURCES
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Approved assets <span className="text-[#0E5A44]">— with</span>{" "}
              <br />
              <span className="text-[#0E5A44]">rights and currentness.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Downloads appear only when the asset registry holds current,
            rights-approved files. Use each asset only as its published guidance
            permits.
          </p>
        </div>

        {/* 4-Column Assets Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {ASSET_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_16px_#0000001A] flex flex-col justify-between group"
            >
              {/* Top Media / Preview Container */}
              {card.hasImage && card.imageSrc ? (
                <div className="relative w-full aspect-[16/10] bg-gray-900 overflow-hidden">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt || card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
              ) : (
                <div
                  className={`relative w-full aspect-[16/10] ${card.imageBgClass} flex items-center justify-center p-6`}
                >
                  <span
                    className={`text-2xl sm:text-3xl font-bold tracking-tight ${card.logoTextColor} font-sans`}
                  >
                    {card.logoText}
                  </span>
                </div>
              )}

              {/* Bottom Content Area */}
              <div className="p-6 flex flex-col justify-between gap-6 grow">
                <div className="flex flex-col gap-3">
                  <h3 className="text-base font-bold text-[#111827]">
                    {card.title}
                  </h3>

                  <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
                    {card.description}
                  </p>

                  {/* Guidance Box Container */}
                  <div className="bg-[#FEF3C7]/70 rounded-xl p-3 border border-amber-200/80 text-[11px] text-[#92400E] leading-snug font-normal">
                    {card.guidanceText}
                  </div>
                </div>

                {/* Download Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    className="w-full py-2.5 px-4 rounded-xl border border-black/15 bg-white hover:bg-gray-50 text-xs font-mono font-semibold text-[#111827] transition-all cursor-pointer shadow-2xs text-center"
                  >
                    {card.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
