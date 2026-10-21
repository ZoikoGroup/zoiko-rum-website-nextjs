import React from "react";
import Image from "next/image";

interface FeatureCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  tag: string;
  href?: string;
}

const FEATURE_CARDS: FeatureCardProps[] = [
  {
    imageSrc: "/images/fund/4.png",
    imageAlt: "Milestone-bound aerial desk view",
    title: "Milestone-bound",
    description:
      "Funding stays connected to the milestone and governing version it supports.",
    tag: "MILESTONE/VERSION CHIP",
    href: "#",
  },
  {
    imageSrc: "/images/fund/5.png",
    imageAlt: "Amount & currency laptop on wooden table",
    title: "Amount & currency",
    description:
      "See the current source-backed amount and currency before committing.",
    tag: "REVIEW SUMMARY",
    href: "#",
  },
  {
    imageSrc: "/images/fund/6.png",
    imageAlt: "Authority explicit portrait woman in red",
    title: "Authority explicit",
    description:
      "Know whether you can fund and whether another decision is still required.",
    tag: "PERMISSION/APPROVAL CARD",
    href: "#",
  },
  {
    imageSrc: "/images/fund/7.png",
    imageAlt: "Source-confirmed office workspace",
    title: "Source-confirmed",
    description:
      "A submitted payment step is not funded until the authoritative source confirms it.",
    tag: "SOURCE/CURRENTNESS ROW",
    href: "#",
  },
  {
    imageSrc: "/images/fund/8.png",
    imageAlt: "Change-aware tablet and coffee desk",
    title: "Change-aware",
    description:
      "Material changes require review or re-evaluation — no silently stale funding.",
    tag: "DELTA/STALE BANNER",
    href: "#",
  },
  {
    imageSrc: "/images/fund/9.png",
    imageAlt: "Evidence-connected modern architecture exterior",
    title: "Evidence-connected",
    description:
      "Material funding events remain connected to the engagement record.",
    tag: "ACTIVITY TRAIL",
    href: "#",
  },
] as const;

export default function MileStoneFundingClarity(): React.JSX.Element {
  return (
    <section id="clarity" className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto">
        {/* Subtitle / Header Kicker */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
          <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
            FUNDING CLARITY
          </span>
        </div>

        {/* Main Section Heading */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] mb-12 sm:mb-16">
          Six things <span className="text-[#0E5A44]">that stay explicit.</span>
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          {FEATURE_CARDS.map((card, index) => (
            <a
              key={index}
              href={card.href || "#"}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-black/5"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content Container */}
              <div className="flex flex-col flex-1 p-5 justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#111827] mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed mb-6 font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Tag / Footer Chip Label */}
                <div className="pt-2">
                  <span className="text-[10px] font-semibold tracking-wider text-[#0E5A44] uppercase font-mono block">
                    {card.tag}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
