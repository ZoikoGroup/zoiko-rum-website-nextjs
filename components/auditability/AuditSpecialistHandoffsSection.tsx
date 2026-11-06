"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AuditHandoffCard {
  number: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const AUDIT_HANDOFF_CARDS: AuditHandoffCard[] = [
  {
    number: "01",
    title: "Audit & Reporting",
    description: "Operational timelines and reporting, where available.",
    linkText: "Audit & Reporting",
    href: "/audit/reporting",
    imageSrc: "/images/audit/14.png",
    imageAlt: "Team members analyzing operational timelines and reporting data",
  },
  {
    number: "02",
    title: "Records & Exports",
    description: "Permissioned evidence packaging and controlled export.",
    linkText: "Records & Exports",
    href: "/audit/exports",
    imageSrc: "/images/audit/15.png",
    imageAlt:
      "Executives preparing permissioned evidence packaging and exports",
  },
  {
    number: "03",
    title: "Source owners",
    description:
      "Contracts, Approvals, Policy, Payments and Trust stay authoritative.",
    linkText: "Governance Model",
    href: "/governance/model",
    imageSrc: "/images/audit/16.png",
    imageAlt:
      "Governance board inspecting authoritative source ownership domains",
  },
];

export default function AuditSpecialistHandoffsSection() {
  return (
    <section
      id="audit-handoffs"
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
            Timelines, exports <span className="text-[#0E5A44]">— and</span>{" "}
            <br />
            <span className="text-[#0E5A44]">the sources themselves.</span>
          </h2>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {AUDIT_HANDOFF_CARDS.map((card) => (
            <div
              key={card.number}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_16px_#0000000F] flex flex-col justify-between group"
            >
              {/* Top Image Container with Number Badge */}
              <div className="relative w-full aspect-[16/9] bg-gray-900 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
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
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-6 grow">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-[#0A6660] leading-snug">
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
