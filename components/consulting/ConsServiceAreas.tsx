import React from "react";
import Image from "next/image";

interface ServiceCard {
  title: string;
  description: string;
  notImpliedText: string;
  imageSrc: string;
  imageAlt: string;
}

const TOP_CARDS: ServiceCard[] = [
  {
    title: "Corporate strategy",
    description:
      "Strategy development, analysis and decision support where offered by live professionals.",
    notImpliedText:
      "Not implied: promised growth, valuation or competitive outcomes.",
    imageSrc: "/images/cons/2.png",
    imageAlt: "Team collaborating on corporate strategy session",
  },
  {
    title: "Operations",
    description: "Operating-model, process and operational improvement work.",
    notImpliedText:
      "Not implied: automatic cost-savings or productivity gains.",
    imageSrc: "/images/cons/3.png",
    imageAlt: "Laptop and workspace representing operations",
  },
];

const BOTTOM_CARDS: ServiceCard[] = [
  {
    title: "Transformation",
    description: "Change planning, governance and execution support.",
    notImpliedText: 'Not implied: "successful transformation guaranteed."',
    imageSrc: "/images/cons/4.png",
    imageAlt: "Professional working on transformation planning",
  },
  {
    title: "Market research",
    description:
      "Research design, analysis, synthesis and market/customer insight.",
    notImpliedText:
      "Not implied: accuracy, representativeness or proprietary data without evidence.",
    imageSrc: "/images/cons/5.png",
    imageAlt: "Overhead view of researcher analyzing market data",
  },
  {
    title: "PMO",
    description:
      "Program/project governance, planning, coordination and reporting.",
    notImpliedText:
      "Not implied: internal authority, employment or certification.",
    imageSrc: "/images/cons/6.png",
    imageAlt: "Project management tablet and planning documents",
  },
];

export default function ConsServiceAreas() {
  return (
    <section
      id="service-areas"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CONSULTING SERVICE AREAS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Representative areas{" "}
              <span className="text-[#0E5A44]">— live inventory decides.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-md leading-relaxed">
            Search facets, counts and availability come from the live
            marketplace taxonomy. Related families include Strategy &
            Management, Project & Program Management and Research & Analysis
            where supported.
          </p>
        </div>

        {/* Top Row: 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {TOP_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[340px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 group"
            >
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />

              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-1.5">
                  REPRESENTATIVE AREA
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed mb-4">
                  {card.description}
                </p>

                <div className="pt-3 border-t border-dashed border-white/20 w-full">
                  <p className="text-[10.5px] text-[#E6C98F] leading-relaxed font-normal">
                    {card.notImpliedText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BOTTOM_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[340px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-7 bg-gray-900 group"
            >
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />

              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-1.5">
                  REPRESENTATIVE AREA
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs text-gray-200 font-medium leading-relaxed mb-4">
                  {card.description}
                </p>

                <div className="pt-3 border-t border-dashed border-white/20 w-full">
                  <p className="text-[10.5px] text-[#E6C98F] leading-relaxed font-normal">
                    {card.notImpliedText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
