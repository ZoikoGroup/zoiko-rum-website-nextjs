"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart2, Globe, Shield } from "lucide-react";

interface BoundaryCard {
  desktopImage: string;
  mobileImage: string;
  badgeNumber: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
}

const boundaries: BoundaryCard[] = [
  {
    desktopImage: "/images/Cookie-Policy/cp6.png",
    mobileImage: "/images/Cookie-Policy/cp22.png",
    badgeNumber: "01",
    icon: <BarChart2 className="w-3.5 h-3.5 text-white" />,
    title: "Analytics & measurement",
    description: "Described only from the current registry and approved sources — nothing inferred.",
    linkText: "Data Protection",
    linkHref: "/data-protection",
  },
  {
    desktopImage: "/images/Cookie-Policy/cp7.png",
    mobileImage: "/images/Cookie-Policy/cp23.png",
    badgeNumber: "02",
    icon: <Globe className="w-3.5 h-3.5 text-white" />,
    title: "Third-party content & embeds",
    description: "Approved explanation, provider links, and no assumed tracking.",
    linkText: "Privacy Policy",
    linkHref: "/privacy-policy",
  },
  {
    desktopImage: "/images/Cookie-Policy/cp8.png",
    mobileImage: "/images/Cookie-Policy/cp24.png",
    badgeNumber: "03",
    icon: <Shield className="w-3.5 h-3.5 text-white" />,
    title: "Security & session",
    description: "Approved security and session technologies, with their source rationale.",
    linkText: "Security Overview",
    linkHref: "/security-compliance",
  },
];

export default function CookieBoundaries() {
  return (
    <section id="boundaries" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — SPECIFIC TECHNOLOGY BOUNDARIES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Analytics, embeds and security —{" "}
            <span className="text-[#0B6657]">each with its own source.</span>
          </h2>
        </div>

        {/* 3 Boundary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {boundaries.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Image banner with floating circular icon badge */}
              <div className="relative w-full aspect-[416/180] overflow-hidden bg-gray-100">
                <Image
                  src={card.desktopImage}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-black/60 backdrop-blur-xs flex items-center justify-center">
                  {card.icon}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0D1C27] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                <Link
                  href={card.linkHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6657] hover:text-[#084e42] transition-colors"
                >
                  <span>{card.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — SPECIFIC TECHNOLOGY BOUNDARIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Analytics, embeds and security —{" "}
            <span className="text-[#0B6657]">each with its own source.</span>
          </h2>
        </div>

        {/* 3 Boundary Cards Stacked */}
        <div className="flex flex-col gap-5">
          {boundaries.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-xs flex flex-col justify-between"
            >
              {/* Image banner with top-left badge */}
              <div className="relative w-full aspect-[350/170] overflow-hidden bg-gray-100">
                <Image
                  src={card.mobileImage}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-xs text-[10px] font-mono font-bold text-white tracking-wider flex items-center justify-center">
                  {card.badgeNumber}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-sm font-bold text-[#0B6657] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#5A6A78] leading-relaxed mb-4">
                    {card.description}
                  </p>
                </div>

                <Link
                  href={card.linkHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6657] hover:text-[#084e42] transition-colors"
                >
                  <span>{card.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
