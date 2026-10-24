"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ProcessCard {
  tag: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const CONTESTED_PROCESS_CARDS: ProcessCard[] = [
  {
    tag: "REVIEW CONTENT",
    title: "Review moderation",
    description:
      "A concern about the review itself follows the approved moderation path.",
    linkText: "Review moderation →",
    href: "#moderation",
    imageSrc: "/images/rev/7.png",
    imageAlt:
      "Team working in modern office environment handling review content moderation",
  },
  {
    tag: "ENGAGEMENT FACTS",
    title: "Dispute Resolution",
    description: "Disagreement about what happened in the engagement.",
    linkText: "Dispute Resolution →",
    href: "#dispute-resolution",
    imageSrc: "/images/rev/8.png",
    imageAlt:
      "Colleagues in meeting room resolving engagement factual disputes",
  },
  {
    tag: "SAFETY & INTEGRITY",
    title: "Report a Concern",
    description: "Impersonation, harassment or marketplace-integrity issues.",
    linkText: "Report a Concern →",
    href: "#report-concern",
    imageSrc: "/images/rev/9.png",
    imageAlt:
      "Team members working together to address safety and marketplace integrity",
  },
] as const;

export default function ContestedFeedbackSection() {
  return (
    <section
      id="contested-feedback"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                WHEN FEEDBACK IS CONTESTED
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
              Use the process <span className="text-[#0E5A44]">that</span>{" "}
              <br />
              <span className="text-[#0E5A44]">matches the issue.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            An open case is not itself a finding of fault.
          </p>
        </div>

        {/* 3 Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {CONTESTED_PROCESS_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group"
            >
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority={idx === 0}
              />

              {/* Ambient Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

              {/* Content Block */}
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

                <Link
                  href={card.href}
                  className="text-xs font-mono font-semibold text-white group-hover:text-[#9ED6CF] transition-colors inline-flex items-center gap-1"
                >
                  {card.linkText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
