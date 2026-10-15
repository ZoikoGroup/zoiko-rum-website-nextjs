import React from "react";
import Image from "next/image";

export default function ThreeImageCards() {
  const cards = [
    {
      image: "/images/statement/36.png",
      badge: "Agree the scope",
      alt: "Man working on laptop agreeing scope",
    },
    {
      image: "/images/statement/37.png",
      badge: "Define the outputs",
      alt: "Top-down view of person working at desk defining outputs",
    },
    {
      image: "/images/statement/38.png",
      badge: "Compare every change",
      alt: "Top-down view of laptop showing calendar and cup of tea",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] py-16 px-6 md:px-12 flex flex-col items-center justify-center font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative group rounded-3xl overflow-hidden aspect-[4/3] bg-neutral-200 border border-[#E6E2D8] shadow-sm"
          >
            <Image
              src={card.image}
              alt={card.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="bg-white/95 backdrop-blur-md text-[#1A1A1A] text-xs font-semibold px-4 py-2 rounded-xl border border-white/40 shadow-sm">
                {card.badge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
