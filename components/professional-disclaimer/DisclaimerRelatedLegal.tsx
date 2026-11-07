"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface LegalCard {
  title: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  href: string;
}

const legalCards: LegalCard[] = [
  {
    title: "Terms of Service",
    description: "Standard platform terms.",
    desktopImage: "/images/Professional-Disclaimer/pd14.png",
    mobileImage: "/images/Professional-Disclaimer/pd34.png",
    href: "/terms-of-service",
  },
  {
    title: "Privacy Policy",
    description: "How personal data is handled.",
    desktopImage: "/images/Professional-Disclaimer/pd15.png",
    mobileImage: "/images/Professional-Disclaimer/pd35.png",
    href: "/privacy-policy",
  },
  {
    title: "Cookie Policy",
    description: "Cookies and similar technologies.",
    desktopImage: "/images/Professional-Disclaimer/pd16.png",
    mobileImage: "/images/Professional-Disclaimer/pd36.png",
    href: "/cookie-policy",
  },
  {
    title: "Accessibility",
    description: "Our accessibility commitment.",
    desktopImage: "/images/Professional-Disclaimer/pd17.png",
    mobileImage: "/images/Professional-Disclaimer/pd37.png",
    href: "/accessibility",
  },
  {
    title: "Legal & Regulatory Notices",
    description: "Entity and regulatory disclosures.",
    desktopImage: "/images/Professional-Disclaimer/pd18.png",
    mobileImage: "/images/Professional-Disclaimer/pd18.png",
    href: "/legal-compliance",
  },
];

export default function DisclaimerRelatedLegal() {
  return (
    <section
      id="related-legal"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — RELATED LEGAL
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            The rest of the{" "}
            <span className="text-[#0B6657]">legal set.</span>
          </h2>
        </div>

        {/* 5 Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {legalCards.map((card, idx) => (
            <Link
              key={idx}
              href={card.href}
              className={`group bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-md hover:border-gray-300 transition-all flex flex-col ${
                idx === legalCards.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              {/* Image banner */}
              <div className="relative w-full aspect-[246/100] overflow-hidden bg-gray-100">
                <Image
                  src={card.desktopImage}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card Body */}
              <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xs sm:text-[13px] font-bold text-[#0D1C27] mb-1 group-hover:text-[#0B6657] transition-colors leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-[#7A8B99] leading-snug">
                    {card.description}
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
            — RELATED LEGAL
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            The rest of
            <br />
            the <span className="text-[#0B6657]">legal set.</span>
          </h2>
        </div>

        {/* 5 Cards Row with Horizontal Scroll */}
        <div className="flex gap-2.5 overflow-x-auto pb-4 snap-x no-scrollbar -mx-4 px-4">
          {legalCards.map((card, idx) => (
            <Link
              key={idx}
              href={card.href}
              className="min-w-[125px] max-w-[140px] shrink-0 bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-2xs flex flex-col snap-start"
            >
              <div className="relative w-full aspect-[130/95] overflow-hidden bg-gray-100">
                <Image
                  src={card.mobileImage}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-[11px] font-bold text-[#0D1C27] leading-tight mb-1">
                    {card.title}
                  </h3>
                  <p className="text-[9px] text-[#7A8B99] leading-tight">
                    {card.description}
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
