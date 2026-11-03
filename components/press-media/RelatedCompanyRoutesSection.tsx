"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RelatedCompanyRouteCard {
  number: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const RELATED_COMPANY_ROUTES: RelatedCompanyRouteCard[] = [
  {
    number: "01",
    title: "About Zoikorum",
    description: "The full approved company description.",
    linkText: "About Zoikorum",
    href: "/about",
    imageSrc: "/images/press/9.png",
    imageAlt: "Clean modern desk setup with laptop and mouse",
  },
  {
    number: "02",
    title: "Corporate Structure",
    description: "Operator and group relationship.",
    linkText: "Corporate Structure",
    href: "/corporate",
    imageSrc: "/images/press/10.png",
    imageAlt: "Executive working on documents in a corporate setting",
  },
  {
    number: "03",
    title: "Careers",
    description: "Current corporate roles, when available.",
    linkText: "Careers",
    href: "/careers",
    imageSrc: "/images/press/11.png",
    imageAlt: "Team member working diligently in modern office environment",
  },
  {
    number: "04",
    title: "Contact",
    description: "General enquiries outside media.",
    linkText: "Contact",
    href: "/contact",
    imageSrc: "/images/why/3.png",
    imageAlt: "Colleagues having a discussion at an outdoor laptop table",
  },
];

export default function RelatedCompanyRoutesSection() {
  return (
    <section
      id="related-company-routes"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              RELATED COMPANY ROUTES
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Need the full <span className="text-[#0E5A44]">company story?</span>
          </h2>
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {RELATED_COMPANY_ROUTES.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between group"
            >
              {/* Top Image Container with Glassmorphism Number Badge */}
              <div className="relative w-full aspect-[16/10] bg-gray-900 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />

                {/* Top-Left Number Pill Badge */}
                <div className="absolute top-3 left-3 z-10 bg-black/50 backdrop-blur-md rounded-lg px-2.5 py-1 border border-white/20">
                  <span className="font-mono text-[10px] font-bold text-white tracking-widest">
                    {card.number}
                  </span>
                </div>
              </div>

              {/* Bottom Content Container */}
              <div className="p-6 flex flex-col justify-between gap-6 grow">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-[#0E5A44]">
                    {card.title}
                  </h3>

                  <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Action Route Link */}
                <div className="pt-2">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0E5A44] hover:text-[#0A4333] transition-colors group/link"
                  >
                    <span>{card.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
