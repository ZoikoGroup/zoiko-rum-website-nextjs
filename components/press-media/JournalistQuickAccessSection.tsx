"use client";

import React from "react";
import Image from "next/image";

interface QuickAccessCard {
  title: string;
  description: string;
  badgeText: string;
  badgeStyle: "green" | "gray" | "outline";
  imageSrc: string;
  imageAlt: string;
}

const QUICK_ACCESS_CARDS: QuickAccessCard[] = [
  {
    title: "Company facts",
    description: "Official description, operator and headquarters.",
    badgeText: "Always available",
    badgeStyle: "green",
    imageSrc: "/images/corporate/18.png",
    imageAlt:
      "Executive working in modern office environment representing company facts",
  },
  {
    title: "Official updates",
    description: "Announcements, statements and releases.",
    badgeText: "When published",
    badgeStyle: "gray",
    imageSrc: "/images/careers/5.png",
    imageAlt: "Journalist writing official press updates on laptop",
  },
  {
    title: "Media resources",
    description: "Approved logos, imagery and fact sheets.",
    badgeText: "When rights-approved",
    badgeStyle: "outline",
    imageSrc: "/images/webhooks/2.png",
    imageAlt: "Top down desk setup for media assets and resources",
  },
  {
    title: "Media enquiries",
    description: "Journalist primary contact intake.",
    badgeText: "Approved route",
    badgeStyle: "green",
    imageSrc: "/images/careers/25.png",
    imageAlt: "Corporate communications team discussing media enquiry routing",
  },
  {
    title: "Request comment",
    description: "Fact or comment request submission.",
    badgeText: "Conditional",
    badgeStyle: "gray",
    imageSrc: "/images/careers/3.png",
    imageAlt: "Media interviews and statement drafting discussion",
  },
  {
    title: "Interview request",
    description: "Request availability — never promised.",
    badgeText: "Conditional",
    badgeStyle: "gray",
    imageSrc: "/images/careers/4.png",
    imageAlt: "Colleagues collaborating on executive interview scheduling",
  },
];

export default function JournalistQuickAccessSection() {
  return (
    <section
      id="journalist-quick-access"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                JOURNALIST QUICK ACCESS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              On deadline? <span className="text-[#0E5A44]">Start here.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-md leading-relaxed">
            Press &amp; Media is Zoikorum&apos;s official corporate
            communications destination for verified company information,
            approved media materials and journalist routing.
          </p>
        </div>

        {/* 6-Column Quick Access Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch">
          {QUICK_ACCESS_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between group"
            >
              {/* Top Image Container */}
              <div className="relative w-full aspect-[4/3] bg-gray-900 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Bottom Content Container */}
              <div className="p-4 flex flex-col justify-between gap-5 grow">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-sm font-bold text-[#0E5A44] leading-tight">
                    {card.title}
                  </h3>

                  <p className="text-[11px] text-[#4B5563] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Status Badge Pill */}
                <div className="pt-1">
                  {card.badgeStyle === "green" && (
                    <span className="inline-block bg-[#E1EDE8] border border-[#0E5A44]/15 rounded-full px-3 py-1 text-[10px] font-mono font-medium text-[#0E5A44]">
                      {card.badgeText}
                    </span>
                  )}

                  {card.badgeStyle === "gray" && (
                    <span className="inline-block bg-gray-100 border border-black/10 rounded-full px-3 py-1 text-[10px] font-mono font-medium text-gray-600">
                      {card.badgeText}
                    </span>
                  )}

                  {card.badgeStyle === "outline" && (
                    <span className="inline-block bg-white border border-black/15 rounded-full px-3 py-1 text-[10px] font-mono font-medium text-gray-500">
                      {card.badgeText}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
