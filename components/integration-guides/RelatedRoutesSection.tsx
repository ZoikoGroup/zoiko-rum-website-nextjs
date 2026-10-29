"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RouteCard {
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
  imageSrc: string;
  imageAlt: string;
}

const RELATED_ROUTES_CARDS: RouteCard[] = [
  {
    title: "API Documentation",
    description: "Exact endpoint, schema and authentication details.",
    linkText: "Explore API Documentation",
    linkHref: "/docs",
    imageSrc: "/images/webhooks/11.png",
    imageAlt:
      "Developer working on laptop reviewing API documentation and endpoint contracts",
  },
  {
    title: "Webhooks",
    description: "Exact event, payload and delivery details.",
    linkText: "Explore Webhooks",
    linkHref: "/webhooks",
    imageSrc: "/images/webhooks/8.png",
    imageAlt: "Desk workspace representing webhook event and payload contracts",
  },
  {
    title: "API Status",
    description: "A published guide isn't proof a service is healthy.",
    linkText: "Check API Status",
    linkHref: "/status",
    imageSrc: "/images/webhooks/13.png",
    imageAlt: "Developer service health and status monitoring center",
  },
  {
    title: "Enterprise & support",
    description: "Account access, security review and procurement.",
    linkText: "Enterprise Access",
    linkHref: "/enterprise",
    imageSrc: "/images/why/9.png",
    imageAlt:
      "Team collaboration setting representing enterprise access and procurement",
  },
];

export default function RelatedRoutesSection() {
  return (
    <section
      id="related-routes-support"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              RELATED ROUTES &amp; SUPPORT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Exact truth lives <br />
            <span className="text-[#0E5A44]">with its owner.</span>
          </h2>
        </div>

        {/* 4-Column Related Routes Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {RELATED_ROUTES_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between"
            >
              {/* Top Image Container with small overlay badge/icon */}
              <div className="relative w-full aspect-[16/10] bg-gray-100">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover"
                  priority
                />

                <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                  <ArrowRight className="w-3.5 h-3.5 -rotate-45" />
                </div>
              </div>

              {/* Bottom Content Body */}
              <div className="p-6 flex flex-col justify-between gap-6 grow">
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-[#111827]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4B5563] font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <Link
                  href={card.linkHref}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0E5A44] hover:text-[#0A4333] transition-colors group"
                >
                  <span>{card.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
