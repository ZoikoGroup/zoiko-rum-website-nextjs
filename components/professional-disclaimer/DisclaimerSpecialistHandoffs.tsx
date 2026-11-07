"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HandoffCard {
  number: string;
  title: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  linkText: string;
  linkHref: string;
}

const handoffCards: HandoffCard[] = [
  {
    number: "01",
    title: "Contracts & SOWs",
    description: "Engagement-specific obligations and terms.",
    desktopImage: "/images/Professional-Disclaimer/pd9.png",
    mobileImage: "/images/Professional-Disclaimer/pd28.png",
    linkText: "Contracts & Controls",
    linkHref: "/contracts-and-controls",
  },
  {
    number: "02",
    title: "Payment & refunds",
    description: "Program terms and payment state.",
    desktopImage: "/images/Professional-Disclaimer/pd10.png",
    mobileImage: "/images/Professional-Disclaimer/pd29.png",
    linkText: "Payment Protection",
    linkHref: "/escrow-protection",
  },
  {
    number: "03",
    title: "Disputes & complaints",
    description: "Contested engagement facts or outcomes.",
    desktopImage: "/images/Professional-Disclaimer/pd11.png",
    mobileImage: "/images/Professional-Disclaimer/pd30.png",
    linkText: "Dispute Resolution",
    linkHref: "/dispute-resolution",
  },
  {
    number: "04",
    title: "Safety concerns",
    description: "Misrepresentation, safety or integrity.",
    desktopImage: "/images/Professional-Disclaimer/pd12.png",
    mobileImage: "/images/Professional-Disclaimer/pd31.png",
    linkText: "Report a Concern",
    linkHref: "/report-a-concern",
  },
];

export default function DisclaimerSpecialistHandoffs() {
  return (
    <section
      id="handoffs"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — SPECIALIST HANDOFFS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            The right source{" "}
            <span className="text-[#0B6657]">for each question.</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-4 gap-5">
          {handoffCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Image with top-left badge */}
              <div className="relative w-full aspect-[280/160] overflow-hidden bg-gray-100">
                <Image
                  src={card.desktopImage}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-xs text-[10px] font-mono font-bold text-white tracking-wider flex items-center justify-center">
                  {card.number}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-sm font-bold text-[#0D1C27] mb-1.5">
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

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — SPECIALIST HANDOFFS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            The right source{" "}
            <span className="text-[#0B6657]">for each question.</span>
          </h2>
        </div>

        {/* 4 Cards Stacked Vertically */}
        <div className="flex flex-col gap-5">
          {handoffCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-xs flex flex-col justify-between"
            >
              {/* Image banner */}
              <div className="relative w-full aspect-[350/160] overflow-hidden bg-gray-100">
                <Image
                  src={card.mobileImage}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-xs text-[10px] font-mono font-bold text-white tracking-wider flex items-center justify-center">
                  {card.number}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-sm font-bold text-[#0D1C27] mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#5A6A78] leading-relaxed mb-3">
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
