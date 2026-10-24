"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PerspectiveDetail {
  label: string;
  subtext: string;
  badge: string;
  badgeStyle: string;
}

interface PathCard {
  tag: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const BUYER_DETAILS: PerspectiveDetail[] = [
  {
    label: "Case stage",
    subtext: "Same for both parties",
    badge: "In review",
    badgeStyle: "bg-[#FAF3E8] text-[#855B14] border-black/5",
  },
  {
    label: "Shared evidence",
    subtext: "SOW v1, milestone 2, acceptance decision",
    badge: "Visible",
    badgeStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
  },
  {
    label: "Your private notes",
    subtext: "Party-private",
    badge: "Only you",
    badgeStyle: "bg-gray-100 text-[#4B5563] border-black/10",
  },
  {
    label: "Reviewer notes",
    subtext: "Reviewer-only",
    badge: "Restricted",
    badgeStyle: "bg-gray-100 text-[#6B7280] border-black/10",
  },
  {
    label: "Your next action",
    subtext: "Respond to evidence request",
    badge: "Due per terms",
    badgeStyle: "bg-[#FAF3E8] text-[#855B14] border-black/5",
  },
];

const PROFESSIONAL_DETAILS: PerspectiveDetail[] = [
  {
    label: "Case stage",
    subtext: "Same for both parties",
    badge: "In review",
    badgeStyle: "bg-[#FAF3E8] text-[#855B14] border-black/5",
  },
  {
    label: "Shared evidence",
    subtext: "SOW v1, milestone 2, acceptance decision",
    badge: "Visible",
    badgeStyle: "bg-[#E1EDE8] text-[#0E5A44] border-black/5",
  },
  {
    label: "Your private notes",
    subtext: "Party-private",
    badge: "Only you",
    badgeStyle: "bg-gray-100 text-[#4B5563] border-black/10",
  },
  {
    label: "Reviewer notes",
    subtext: "Reviewer-only",
    badge: "Restricted",
    badgeStyle: "bg-gray-100 text-[#6B7280] border-black/10",
  },
  {
    label: "Your next action",
    subtext: "Awaiting response from buyer",
    badge: "In progress",
    badgeStyle: "bg-gray-100 text-[#4B5563] border-black/10",
  },
];

const RESOLUTION_PATHS: PathCard[] = [
  {
    tag: "WHERE SUPPORTED",
    title: "Direct resolution",
    description: "Parties resolve through the governed workflow.",
    imageSrc: "/images/dis/16.png",
    imageAlt: "Parties reaching direct resolution through platform tools",
  },
  {
    tag: "WHERE SUPPORTED",
    title: "Mediation",
    description: "Shown only when the program and jurisdiction support it.",
    imageSrc: "/images/dis/17.png",
    imageAlt: "Mediation process involving neutral party support",
  },
  {
    tag: "WHERE SUPPORTED",
    title: "Assisted resolution",
    description: "Another approved process recorded by the authority.",
    imageSrc: "/images/dis/18.png",
    imageAlt: "Assisted resolution panel reviewing case details",
  },
] as const;

export default function CaseStateAndPathsSection() {
  const [perspective, setPerspective] = useState<"buyer" | "professional">(
    "buyer",
  );

  const currentDetails =
    perspective === "buyer" ? BUYER_DETAILS : PROFESSIONAL_DETAILS;

  return (
    <section
      id="resolution-paths"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Part: Dual Perspective Case State */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Context Image Box */}
          <div className="lg:col-span-6 relative w-full aspect-[3/3] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
            <Image
              src="/images/dis/15.png"
              alt="Buyer and professional reviewing shared material case state together"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Right Column: Case State Card with Perspective Toggle */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Header Block */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  FOR BUYERS AND PROFESSIONALS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
                Both sides <br />
                understand <span className="text-[#0E5A44]">the same</span>{" "}
                <br />
                <span className="text-[#0E5A44]">material case state.</span>
              </h2>
            </div>

            {/* Interactive Perspective Table Card */}
            <div className="bg-white rounded-[28px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-4">
              {/* Toggle Switcher Header */}
              <div className="p-1 rounded-xl bg-[#EBE8E0] inline-flex self-start border border-black/5">
                <button
                  type="button"
                  onClick={() => setPerspective("buyer")}
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    perspective === "buyer"
                      ? "bg-white text-[#111827] shadow-2xs"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  Buyer
                </button>
                <button
                  type="button"
                  onClick={() => setPerspective("professional")}
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    perspective === "professional"
                      ? "bg-white text-[#111827] shadow-2xs"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  Professional
                </button>
              </div>

              {/* Rows List */}
              <div className="flex flex-col divide-y divide-black/10">
                {currentDetails.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3 first:pt-1 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#111827]">
                        {item.label}
                      </span>
                      <span className="text-[11px] font-mono text-[#6B7280]">
                        {item.subtext}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border shrink-0 ${item.badgeStyle}`}
                    >
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Part: Resolution Paths Grid */}
        <div className="flex flex-col gap-8">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  RESOLUTION PATHS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
                Use the path that actually <br />
                <span className="text-[#0E5A44]">applies to the case.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
              No universal method, timing or outcome is promised.
            </p>
          </div>

          {/* 3 Resolution Path Overlay Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {RESOLUTION_PATHS.map((card, idx) => (
              <div
                key={idx}
                className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[420px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group"
              >
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-start">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-1">
                    {card.tag}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
