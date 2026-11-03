"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SpecialistRouteCard {
  number: string;
  title: string;
  description: string;
  badgeLabel: string;
  badgeType: "current" | "next" | "coming";
  href: string;
  imageSrc: string;
  imageAlt: string;
  isCurrent?: boolean;
}

const SPECIALIST_ROUTES: SpecialistRouteCard[] = [
  {
    number: "01",
    title: "Governance Model",
    description: "How authority, policy and evidence relate.",
    badgeLabel: "You are here",
    badgeType: "current",
    href: "#governance-model",
    imageSrc: "/images/gov/14.png",
    imageAlt: "Executive working on governance model framework",
    isCurrent: true,
  },
  {
    number: "02",
    title: "Policy Engine",
    description: "Organization rules and requirement evaluation.",
    badgeLabel: "Next",
    badgeType: "next",
    href: "/governance/policy-engine",
    imageSrc: "/images/gov/15.png",
    imageAlt: "Analyst working on policy engine and requirement evaluation",
  },
  {
    number: "03",
    title: "AI Transparency",
    description: "Where AI assists — and where it never decides.",
    badgeLabel: "Coming",
    badgeType: "coming",
    href: "/governance/ai-transparency",
    imageSrc: "/images/gov/16.png",
    imageAlt:
      "Workstation interface showing AI transparency and decision controls",
  },
  {
    number: "04",
    title: "Ethics & Code of Conduct",
    description: "Expected conduct across the marketplace.",
    badgeLabel: "Coming",
    badgeType: "coming",
    href: "/governance/ethics",
    imageSrc: "/images/gov/17.png",
    imageAlt: "Team consulting on ethics and marketplace code of conduct",
  },
  {
    number: "05",
    title: "Auditability",
    description: "Provenance and permissioned records.",
    badgeLabel: "Coming",
    badgeType: "coming",
    href: "/governance/auditability",
    imageSrc: "/images/gov/18.png",
    imageAlt: "Corporate venue exterior representing auditability and records",
  },
];

export default function SpecialistDetailSection() {
  return (
    <section
      id="specialist-detail"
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
            Specialist detail <br />
            is <span className="text-[#0A6660]">one click away.</span>
          </h2>
        </div>

        {/* 5-Column Bento Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
          {SPECIALIST_ROUTES.map((card) => {
            return (
              <Link
                key={card.number}
                href={card.href}
                className={`group relative overflow-hidden rounded-[28px] min-h-[350px] bg-gray-900 border transition-all flex flex-col ${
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

                {/* Dark Gradient Overlay for Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30 group-hover:via-black/70 transition-colors" />

                {/* Card Top & Bottom Content Container */}
                <div className="relative z-10 p-6 flex flex-col justify-end h-full gap-2">
                  {/* Top Number */}
                  <div>
                    <span className="font-mono text-xs font-bold tracking-widest text-[#34D1BF]">
                      {card.number}
                    </span>
                  </div>

                  {/* Bottom Title, Description & Glassmorphism Pill */}
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-base font-bold text-white leading-tight">
                        {card.title}
                      </h3>
                      <p className="text-xs text-gray-300 leading-relaxed font-normal">
                        {card.description}
                      </p>
                    </div>

                    {/* Badge Pills */}
                    <div className="pt-2">
                      {card.badgeType === "current" && (
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#E6F4F1] text-[#0E5A44] border border-[#34D1BF]/40 backdrop-blur-md">
                          {card.badgeLabel}
                        </span>
                      )}

                      {card.badgeType === "next" && (
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-medium bg-black/40 text-white border border-white/20 backdrop-blur-md group-hover:bg-white group-hover:text-[#111827] transition-colors">
                          {card.badgeLabel}
                        </span>
                      )}

                      {card.badgeType === "coming" && (
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-normal bg-black/30 text-gray-400 border border-white/10 backdrop-blur-md">
                          {card.badgeLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
