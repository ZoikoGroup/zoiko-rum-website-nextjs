"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeadquartersCard {
  tag: string;
  addressLine1: string;
  addressLine2: string;
  notImplied: string;
  mapHref: string;
  imageSrc: string;
  imageAlt: string;
}

const HEADQUARTERS_CARDS: HeadquartersCard[] = [
  {
    tag: "US HEADQUARTERS",
    addressLine1: "1401 21st Street, Suite R",
    addressLine2: "Sacramento, CA 95811, USA",
    notImplied:
      "Not implied: state of incorporation, tax domicile or sole US office.",
    mapHref:
      "https://maps.google.com/?q=1401+21st+Street+Suite+R+Sacramento+CA+95811",
    imageSrc: "/images/corporate/15.png",
    imageAlt:
      "Tower Bridge in Sacramento representing US Headquarters location",
  },
  {
    tag: "EUROPEAN HEADQUARTERS",
    addressLine1: "167–169 Great Portland Street, 5th Floor",
    addressLine2: "London W1W 5PF, United Kingdom",
    notImplied:
      "Not implied: UK incorporation, EEA legal presence or universal European coverage.",
    mapHref:
      "https://maps.google.com/?q=167+Great+Portland+Street+London+W1W+5PF",
    imageSrc: "/images/corporate/16.png",
    imageAlt: "London landmark representing European Headquarters location",
  },
];

export default function CorporateHeadquartersSection() {
  return (
    <section
      id="corporate-headquarters"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                HEADQUARTERS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Approved{" "}
              <span className="text-[#0E5A44]">corporate presence.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-md leading-relaxed">
            Addresses are corporate presence facts — not evidence of regulatory
            licensing, professional eligibility, tax residence or service
            availability.
          </p>
        </div>

        {/* 2-Column Headquarters Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {HEADQUARTERS_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-[32px] aspect-[20/10] bg-gray-900 border border-black/10 shadow-[0_4px_16px_#0000002A] flex flex-col justify-end p-6 sm:p-8 lg:p-10 group"
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />

              {/* Dark Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

              {/* Content Overlay */}
              <div className="relative z-10 flex flex-col gap-3 text-white">
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase">
                  {card.tag}
                </span>

                <div className="flex flex-col">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {card.addressLine1}
                  </h3>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {card.addressLine2}
                  </h3>
                </div>

                <p className="text-xs text-gray-300 font-normal leading-relaxed pt-1">
                  {card.notImplied}
                </p>

                <div className="pt-2">
                  <Link
                    href={card.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#9ED6CF] hover:text-white transition-colors group/link"
                  >
                    <span>View on map</span>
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
