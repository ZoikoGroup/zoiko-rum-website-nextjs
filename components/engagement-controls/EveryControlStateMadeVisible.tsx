import React from "react";
import Image from "next/image";

export default function EveryControlStateMadeVisible() {
  const cards = [
    {
      image: "/images/eng/15.png",
      badge: "Ready means ready",
    },
    {
      image: "/images/eng/16.png",
      badge: "Next action, named",
    },
    {
      image: "/images/eng/17.png",
      badge: "Evidence kept",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="relative rounded-3xl overflow-hidden aspect-[16/11] bg-neutral-200 border border-[#E6E2D8] shadow-sm flex items-end p-6 group"
            >
              <Image
                src={card.image}
                alt={card.badge}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

              <span className="relative z-10 px-4 py-2 rounded-xl bg-white/95 backdrop-blur-md text-xs sm:text-sm font-semibold text-[#1A1A1A] shadow-sm">
                {card.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
