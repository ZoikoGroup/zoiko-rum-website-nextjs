"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SpecialistSource {
  title: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  href: string;
}

const sources: SpecialistSource[] = [
  {
    title: "Privacy Policy",
    description: "How personal data is handled.",
    desktopImage: "/images/Cookie-Policy/cp12.png",
    mobileImage: "/images/Cookie-Policy/cp28.png",
    href: "/privacy-policy",
  },
  {
    title: "Privacy Center",
    description: "Rights and choices.",
    desktopImage: "/images/Cookie-Policy/cp13.png",
    mobileImage: "/images/Cookie-Policy/cp29.png",
    href: "/privacy-center",
  },
  {
    title: "Data Protection",
    description: "Security and data handling.",
    desktopImage: "/images/Cookie-Policy/cp14.png",
    mobileImage: "/images/Cookie-Policy/cp30.png",
    href: "/data-protection",
  },
  {
    title: "Terms of Service",
    description: "Standard platform terms.",
    desktopImage: "/images/Cookie-Policy/cp15.png",
    mobileImage: "/images/Cookie-Policy/cp31.png",
    href: "/terms-of-service",
  },
  {
    title: "Accessibility",
    description: "Our accessibility commitment.",
    desktopImage: "/images/Cookie-Policy/cp16.png",
    mobileImage: "/images/Cookie-Policy/cp32.png",
    href: "/accessibility",
  },
];

export default function CookieRelatedSources() {
  return (
    <section id="related" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — RELATED PRIVACY &amp; LEGAL
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            The specialist sources.
          </h2>
        </div>

        {/* 5 Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {sources.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className={`group bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-md hover:border-gray-300 transition-all flex flex-col ${
                idx === sources.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              {/* Image banner */}
              <div className="relative w-full aspect-[246/100] overflow-hidden bg-gray-100">
                <Image
                  src={item.desktopImage}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card Body */}
              <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xs sm:text-[13px] font-bold text-[#0D1C27] mb-1 group-hover:text-[#0B6657] transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-[#7A8B99] leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-5">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — RELATED PRIVACY &amp; LEGAL
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            The specialist sources.
          </h2>
        </div>

        {/* 5 Cards Row with Horizontal Scroll */}
        <div className="flex gap-2.5 overflow-x-auto pb-4 snap-x no-scrollbar -mx-4 px-4">
          {sources.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="min-w-[130px] max-w-[145px] shrink-0 bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-2xs flex flex-col snap-start"
            >
              <div className="relative w-full aspect-[140/90] overflow-hidden bg-gray-100">
                <Image
                  src={item.mobileImage}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-[11px] font-bold text-[#0D1C27] leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[9px] text-[#7A8B99] leading-tight">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
