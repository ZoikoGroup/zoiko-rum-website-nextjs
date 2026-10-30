"use client";

import React from "react";
import Image from "next/image";

interface RoleCard {
  tag: string;
  title: string;
  description: string;
  positiveCallout: string;
  negativeCallout: string;
  imageSrc: string;
  imageAlt: string;
}

const ROLES_CARDS: RoleCard[] = [
  {
    tag: "GROUP AFFILIATION",
    title: "Zoiko Group",
    description:
      'Group context for the approved "a Zoiko Group company" affiliation.',
    positiveCallout: "Exact affiliation phrase, preserved word for word.",
    negativeCallout: "No ownership percentage, control or direct-parent label.",
    imageSrc: "/images/corporate/8.png",
    imageAlt:
      "Grand historic corporate headquarters interior representing Zoiko Group affiliation",
  },
  {
    tag: "OPERATOR",
    title: "Zoiko Tech Inc.",
    description: "The entity named by approved sources as Zoikorum's operator.",
    positiveCallout: "Operates the marketplace and its technology platform.",
    negativeCallout: "Not a universal counterparty for every agreement.",
    imageSrc: "/images/corporate/9.png",
    imageAlt:
      "Modern glass office space representing legal operator Zoiko Tech Inc.",
  },
  {
    tag: "MARKETPLACE / BRAND",
    title: "Zoikorum™",
    description:
      "Professional discovery and governed engagement infrastructure.",
    positiveCallout: "The public product and marketplace identity.",
    negativeCallout: "Not a separate corporation unless a source says so.",
    imageSrc: "/images/corporate/10.png",
    imageAlt:
      "Professional working on laptop in modern office environment representing Zoikorum brand",
  },
];

export default function ThreeRolesSection() {
  return (
    <section
      id="three-roles"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              GROUP, OPERATOR &amp; MARKETPLACE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Three roles, <span className="text-[#0E5A44]">kept precise.</span>
          </h2>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {ROLES_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between"
            >
              {/* Top Image Box */}
              <div className="relative w-full aspect-[16/10] bg-gray-900">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Bottom Content Area */}
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-6 grow">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase">
                    {card.tag}
                  </span>

                  <h3 className="text-xl font-bold text-[#111827]">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#4B5563] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Callout Badges Stack */}
                <div className="flex flex-col gap-2.5 pt-2">
                  {/* Positive Green Callout Box */}
                  <div className="bg-[#E1EDE8] border border-[#0E5A44]/15 rounded-xl px-3.5 py-2.5 text-xs text-[#0E5A44] font-medium leading-normal">
                    {card.positiveCallout}
                  </div>

                  {/* Negative Amber Callout Box */}
                  <div className="bg-[#FEF3C7]/70 border border-amber-200/80 rounded-xl px-3.5 py-2.5 text-xs text-[#92400E] font-normal leading-normal">
                    {card.negativeCallout}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
