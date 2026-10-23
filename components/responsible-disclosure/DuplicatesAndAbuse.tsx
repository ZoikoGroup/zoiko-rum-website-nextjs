"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface HandlingCard {
  tag: string;
  title: string;
  description: string;
  linkText?: string;
  href?: string;
  imageSrc: string;
  imageAlt: string;
}

const HANDLING_CARDS: HandlingCard[] = [
  {
    tag: "DUPLICATE",
    title: "Already known",
    description: "Never exposes another reporter or case.",
    imageSrc: "/images/res/8.png",
    imageAlt: "Digital workspace representing duplicate submission review",
  },
  {
    tag: "OUT OF SCOPE / NOT SECURITY",
    title: "Routed elsewhere",
    description: "An alternate route is explained where safe.",
    linkText: "Check the route →",
    href: "#right-route",
    imageSrc: "/images/res/9.png",
    imageAlt: "Team members routing report to correct specialist channel",
  },
  {
    tag: "ABUSIVE SUBMISSIONS",
    title: "Rate-limited & reviewed",
    description: "Abuse resistance without punishing good-faith reporters.",
    imageSrc: "/images/res/10.png",
    imageAlt: "Individual in focused environment monitoring submission metrics",
  },
] as const;

export default function DuplicatesAndAbuse() {
  return (
    <section
      id="duplicates"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              DUPLICATES, OUT-OF-SCOPE &amp; ABUSE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Handled safely — <span className="text-[#0E5A44]">never</span>{" "}
            <br />
            <span className="text-[#0E5A44]">as a public accusation.</span>
          </h2>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {HANDLING_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="relative w-full rounded-[32px] overflow-hidden min-h-[360px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group"
            >
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority={idx === 0}
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

              {/* Content Container */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-2">
                  {card.tag}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                  {card.description}
                </p>

                {card.linkText && card.href && (
                  <Link
                    href={card.href}
                    className="text-xs font-mono font-semibold text-white group-hover:text-[#9ED6CF] transition-colors inline-flex items-center gap-1"
                  >
                    {card.linkText}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
