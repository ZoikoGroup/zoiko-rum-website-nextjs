import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SpecialistCard {
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SPECIALIST_CARDS: SpecialistCard[] = [
  {
    title: "Legal",
    description: "Legal work stays with authorized legal professionals.",
    linkText: "Legal",
    href: "/solutions/legal",
    imageSrc: "/images/cons/12.png",
    imageAlt: "Ornate interior representing legal and formal architecture",
  },
  {
    title: "Finance & Accounting",
    description: "Finance work with its own guardrails.",
    linkText: "Finance & Accounting",
    href: "/solutions/finance",
    imageSrc: "/images/cons/11.png",
    imageAlt: "Modern workspace representing finance and accounting",
  },
  {
    title: "Technology",
    description: "Technical delivery and security work.",
    linkText: "Technology",
    href: "/solutions/technology",
    imageSrc: "/images/cons/12.png",
    imageAlt: "Modern conference room representing technology delivery",
  },
] as const;

export default function ConsSpecialistWork() {
  return (
    <section
      id="specialist-work"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SPECIALIST WORK
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Consulting doesn’t authorize{" "}
              <span className="text-[#0E5A44]">other disciplines.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            If the project also needs legal, finance or technology expertise,
            use the specialist Solutions route.
          </p>
        </div>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SPECIALIST_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[350px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group"
            >
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-2">
                  SOLUTIONS
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#9ED6CF] transition-colors font-mono"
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
