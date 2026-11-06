"use client";

import React from "react";
import Image from "next/image";

interface PrincipleCard {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  className?: string; // Layout grid span
}

const PRINCIPLE_CARDS: PrincipleCard[] = [
  {
    number: "01",
    title: "Act with integrity",
    description:
      "Represent identity, authority, capabilities, engagement facts and records accurately. Do not treat a claim, generated summary or allegation as authoritative evidence.",
    imageSrc: "/images/ethics/4.png",
    imageAlt: "Team members collaborating with integrity on project details",
    className: "lg:col-span-5",
  },
  {
    number: "02",
    title: "Respect people and boundaries",
    description:
      "Use marketplace and engagement workflows respectfully, protect restricted information, and use the correct specialist route for safety, privacy or security concerns.",
    imageSrc: "/images/ethics/5.png",
    imageAlt: "Professionals respecting boundaries in a collaborative meeting",
    className: "lg:col-span-7",
  },
  {
    number: "03",
    title: "Work within authority",
    description:
      "Approve, accept, change or act only within the authority and context the source system assigns.",
    imageSrc: "/images/ethics/6.png",
    imageAlt: "Professionals reviewing authority permissions and roles",
    className: "lg:col-span-4",
  },
  {
    number: "04",
    title: "Keep evidence specific",
    description:
      "Verification, reviews, policy and audit signals answer different questions. Do not collapse them into one trust or ethics score.",
    imageSrc: "/images/ethics/7.png",
    imageAlt: "Analysts evaluating specific evidence and audit data",
    className: "lg:col-span-4",
  },
  {
    number: "05",
    title: "Use AI as assistance",
    description:
      "AI may help organize, summarize, classify or draft where approved. Accountable people or policy remain responsible for consequential decisions.",
    imageSrc: "/images/ethics/8.png",
    imageAlt: "Consultant reviewing AI-assisted drafts and summaries",
    className: "lg:col-span-4",
  },
  {
    number: "06",
    title: "Use fair process",
    description:
      "A concern is not a finding. Restricted reports, contested facts and outcomes stay with the source process that owns them.",
    imageSrc: "/images/ethics/9.png",
    imageAlt:
      "Overhead view of architectural blueprints and fair process workflow documents",
    className: "lg:col-span-5",
  },
  {
    number: "07",
    title: "Respect professional independence",
    description:
      "Independent professionals and firms remain responsible for their services and applicable professional duties.",
    imageSrc: "/images/ethics/10.png",
    imageAlt: "Independent professionals collaborating in workspace",
    className: "lg:col-span-3",
  },
  {
    number: "08",
    title: "Preserve currentness",
    description:
      "Rules, credentials, policies and authority can change; do not rely on stale or superseded state as current.",
    imageSrc: "/images/ethics/11.png",
    imageAlt:
      "Corporate headquarters exterior representing current records and state",
    className: "lg:col-span-4",
  },
];

export default function EightPrinciplesSection() {
  return (
    <section
      id="principles"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              CORE PRINCIPLES
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Eight principles <br />
            <span className="text-[#0E5A44]">that guide conduct.</span>
          </h2>
        </div>

        {/* Bento Grid Layout matching reference proportions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {PRINCIPLE_CARDS.map((card) => (
            <div
              key={card.number}
              className={`${card.className} group relative overflow-hidden rounded-[28px] min-h-[300px] bg-gray-900 border border-black/10 shadow-[0_4px_16px_#0000002A] flex flex-col justify-end`}
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20 group-hover:via-black/70 transition-colors" />

              {/* Card Content Stack */}
              <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end h-full gap-12">
                {/* Bottom Title & Description */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs font-bold tracking-widest text-[#34D1BF]">
                    {card.number}
                  </span>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-normal">
                    {card.description}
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
