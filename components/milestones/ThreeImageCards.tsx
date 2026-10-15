import React from "react";
import Image from "next/image";

export default function ThreeImageCards() {
  const cards = [
    {
      image: "/images/milestone/11.png",
      label: "Define the stage",
    },
    {
      image: "/images/milestone/12.png",
      label: "Submit the evidence",
    },
    {
      image: "/images/milestone/13.png",
      label: "Record the decision",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] py-16 px-6 md:px-12 flex justify-center font-sans antialiased">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm bg-neutral-200 group"
          >
            {/* Background Image */}
            <Image
              src={card.image}
              alt={card.label}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Bottom Left Floating Badge */}
            <div className="absolute bottom-5 left-5 z-10 bg-white/95 backdrop-blur-md rounded-xl px-4 py-2.5 shadow-md border border-white/40">
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                {card.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
