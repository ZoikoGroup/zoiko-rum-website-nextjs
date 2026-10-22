import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface DeclarationCard {
  kicker: string;
  title: string;
  bullet1: string;
  bullet2: string;
  imageSrc: string;
  imageAlt: string;
}

const DECLARATION_CARDS: DeclarationCard[] = [
  {
    kicker: "FIRM DECLARATIONS",
    title: "Firms declare for the firm",
    bullet1: "Firm availability doesn't come from team members automatically.",
    bullet2: "Aggregation only with an approved, authoritative rule.",
    imageSrc: "/images/avail/15.png",
    imageAlt: "Team collaborating at firm office workspace",
  },
  {
    kicker: "INDIVIDUAL DECLARATIONS",
    title: "Each professional declares their own",
    bullet1: "Declarations stay separate from verified trust facts.",
    bullet2: "History is versioned — never silently rewritten.",
    imageSrc: "/images/avail/16.png",
    imageAlt: "Individual professional working independently on laptop",
  },
] as const;

export default function FirmsAndIndividualDeclarations() {
  return (
    <section
      id="firms"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* 2-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {DECLARATION_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[420px] sm:min-h-[460px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group"
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20" />

              {/* Bottom White Card Overlay */}
              <div className="relative z-10 w-full bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 shadow-xl border border-black/10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                    {card.kicker}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#111827] mb-4">
                    {card.title}
                  </h3>

                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start gap-2.5 text-xs text-[#4B5563] leading-relaxed">
                      <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5" />
                      <span>{card.bullet1}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-[#4B5563] leading-relaxed">
                      <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5" />
                      <span>{card.bullet2}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
