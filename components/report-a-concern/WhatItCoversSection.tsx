"use client";

import React from "react";
import Image from "next/image";

interface CoverageCard {
  family: string;
  title: string;
  statement: string;
  never: string;
  imageSrc: string;
  imageAlt: string;
  colSpan?: string;
}

const COVERAGE_CARDS: CoverageCard[] = [
  {
    family: "FAMILY",
    title: "Suspicious or unsafe behavior",
    statement: '"This interaction feels unsafe or suspicious."',
    never: "Never: that a policy violation is proven.",
    imageSrc: "/images/rep/2.png",
    imageAlt: "Individual working on laptop in a cafe environment",
    colSpan: "lg:col-span-7",
  },
  {
    family: "FAMILY",
    title: "Abuse or harassment",
    statement: "Abusive or threatening conduct, where supported.",
    never: "Never: a criminal classification or guaranteed removal.",
    imageSrc: "/images/rep/3.png",
    imageAlt: "Modern workspace interior with desk lamp and framed art",
    colSpan: "lg:col-span-5",
  },
  {
    family: "FAMILY",
    title: "Impersonation",
    statement: "A profile may be pretending to be someone else.",
    never: "Never: that impersonation is confirmed.",
    imageSrc: "/images/rep/4.png",
    imageAlt: "Portrait of professional in hat looking directly at camera",
    colSpan: "lg:col-span-4",
  },
  {
    family: "FAMILY",
    title: "Marketplace integrity",
    statement: "Manipulation, coordinated abuse or misleading conduct.",
    never: "Never: a public fraud finding.",
    imageSrc: "/images/rep/5.png",
    imageAlt: "Spacious corporate office workspace with glass windows",
    colSpan: "lg:col-span-4",
  },
  {
    family: "FAMILY",
    title: "Review-related safety",
    statement: "Harassment or threats connected to review context.",
    never: "Never: automatic review removal.",
    imageSrc: "/images/rep/6.png",
    imageAlt: "Two team members seated in lounge area discussing work",
    colSpan: "lg:col-span-4",
  },
] as const;

export default function WhatItCoversSection() {
  return (
    <section
      id="what-it-covers"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                WHAT THIS ROUTE COVERS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
              Start with what happened <br />
              <span className="text-[#0E5A44]">— not a legal conclusion.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Plain-language categories from the current configuration —
            availability can vary with product and policy.
          </p>
        </div>

        {/* Asymmetric Bento Grid for Coverage Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {COVERAGE_CARDS.map((card, idx) => (
            <div
              key={idx}
              className={`relative rounded-[32px] overflow-hidden min-h-[360px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group ${
                card.colSpan || "lg:col-span-4"
              }`}
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority={idx < 2}
              />

              {/* Ambient Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

              {/* Content Box */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-2">
                  {card.family}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-4">
                  {card.statement}
                </p>

                <p className="text-[11px] font-mono text-[#E6C98F] leading-normal pt-3 border-t border-white/10 w-full">
                  {card.never}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
