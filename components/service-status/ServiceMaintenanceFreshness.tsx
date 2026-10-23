import React from "react";
import Image from "next/image";

interface MaintenanceCard {
  tag: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const CARDS: MaintenanceCard[] = [
  {
    tag: "PLANNED MAINTENANCE",
    title: "Scheduled work, kept separate",
    description:
      "Only the current approved window, affected components and impact wording. Start and end are planned times — not guarantees, outage promises or SLA waivers.",
    imageSrc: "/images/service/3.png",
    imageAlt: "Team collaborating during planned maintenance discussion",
  },
  {
    tag: "FRESHNESS & STALE DATA",
    title: "Never an old green as current",
    description:
      'If the last known state exceeds the source threshold, it\'s marked stale. If the feed is unavailable, the page says so — it never shows "No incidents" or "operational" by default.',
    imageSrc: "/images/service/4.png",
    imageAlt: "Colleagues reviewing system freshness and data logs",
  },
] as const;

export default function ServiceMaintenanceFreshness() {
  return (
    <section
      id="service-maintenance-freshness"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {CARDS.map((card, index) => (
          <div
            key={index}
            className="relative w-full rounded-[32px] overflow-hidden min-h-[420px] sm:min-h-[460px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group"
          >
            {/* Background Image */}
            <Image
              src={card.imageSrc}
              alt={card.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-2">
                {card.tag}
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {card.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
