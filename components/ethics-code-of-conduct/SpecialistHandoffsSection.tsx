"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HandoffCard {
  number: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const HANDOFF_CARDS: HandoffCard[] = [
  {
    number: "01",
    title: "Policy Engine",
    description: "Organization rules add scoped, contextual requirements.",
    linkText: "Policy Engine",
    href: "/governance/policy-engine",
    imageSrc: "/images/ethics/15.png",
    imageAlt:
      "Overhead view of professional mapping policy rules and scope requirements",
  },
  {
    number: "02",
    title: "AI Transparency",
    description: "AI may assist — never decide misconduct.",
    linkText: "AI Transparency",
    href: "/governance/ai-transparency",
    imageSrc: "/images/ethics/16.png",
    imageAlt:
      "Clean workspace workstation setup representing AI transparency and controls",
  },
  {
    number: "03",
    title: "Auditability",
    description: "Evidence and traceability stay with their sources.",
    linkText: "Auditability",
    href: "/governance/auditability",
    imageSrc: "/images/ethics/17.png",
    imageAlt:
      "Modern architecture representing immutable auditability and permissioned records",
  },
  {
    number: "04",
    title: "Terms of Service",
    description: "Contractual obligations and remedies.",
    linkText: "Terms of Service",
    href: "/terms",
    imageSrc: "/images/ethics/18.png",
    imageAlt:
      "Corporate boardroom representing contractual obligations and legal terms",
  },
];

export default function SpecialistHandoffsSection() {
  return (
    <section
      id="handoffs"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              SPECIALIST HANDOFFS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Policy, AI, audit <span className="text-[#0E5A44]">— and</span>{" "}
            <br />
            <span className="text-[#0E5A44]">the legal sources.</span>
          </h2>
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {HANDOFF_CARDS.map((card) => (
            <div
              key={card.number}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_16px_#0000000F] flex flex-col justify-between group"
            >
              {/* Top Image Container with Number Badge */}
              <div className="relative w-full aspect-[16/10] bg-gray-900 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />

                {/* Number Badge Pill on Top Left */}
                <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">
                  <span className="font-mono text-xs font-bold text-white">
                    {card.number}
                  </span>
                </div>
              </div>

              {/* Bottom Details Box */}
              <div className="p-6 flex flex-col justify-between gap-6 grow">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-[#111827] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Arrow Link */}
                <div>
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E5A44] hover:text-[#0a4332] transition-colors group/link font-mono"
                  >
                    <span>{card.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0E5A44] group-hover/link:translate-x-1 transition-transform" />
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
