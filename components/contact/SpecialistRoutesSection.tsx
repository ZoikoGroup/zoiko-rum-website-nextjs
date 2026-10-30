"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SpecialistRouteCard {
  number: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SPECIALIST_ROUTE_CARDS: SpecialistRouteCard[] = [
  {
    number: "01",
    title: "Payment Support",
    description: "Funding, release, refund or billing state.",
    linkText: "Payment Support",
    href: "/support/payments",
    imageSrc: "/images/contact/1.png",
    imageAlt: "Tablet displaying payment schedule next to coffee cup",
  },
  {
    number: "02",
    title: "Dispute Resolution",
    description: "Contested engagement facts or outcomes.",
    linkText: "Dispute Resolution",
    href: "/support/disputes",
    imageSrc: "/images/contact/2.png",
    imageAlt: "Professional reviewing contested engagement documents",
  },
  {
    number: "03",
    title: "Report a Concern",
    description: "Safety, abuse or marketplace-integrity issues.",
    linkText: "Report a Concern",
    href: "/support/trust",
    imageSrc: "/images/contact/3.png",
    imageAlt: "Quiet lounge interior for confidential concerns intake",
  },
  {
    number: "04",
    title: "Service Status",
    description: "Is something down right now?",
    linkText: "Service Status",
    href: "/status",
    imageSrc: "/images/contact/4.png",
    imageAlt: "Infrastructure operations workspace for service monitoring",
  },
];

export default function SpecialistRoutesSection() {
  return (
    <section
      id="specialist-routes"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              ALREADY IN AN ENGAGEMENT?
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            These have their <span className="text-[#0E5A44]">own</span> <br />
            <span className="text-[#0E5A44]">specialist routes.</span>
          </h2>
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SPECIALIST_ROUTE_CARDS.map((card, idx) => (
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
