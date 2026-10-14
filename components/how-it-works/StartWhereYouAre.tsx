"use client";

import React from "react";
import Link from "next/link";

interface AudienceCard {
  tag: string;
  title: string;
  href: string;
  isPrimary?: boolean;
}

const cards: AudienceCard[] = [
  {
    tag: "Buyer",
    title: "Ready to find the right professional?",
    href: "/find-professionals",
    isPrimary: true,
  },
  {
    tag: "Professional or firm",
    title: "Ready to offer your expertise?",
    href: "/become-a-professional",
  },
  {
    tag: "Enterprise",
    title: "Managing professional services at scale?",
    href: "/enterprises",
  },
];

export default function StartWhereYouAre() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Centered Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0D1C27] text-center mb-12 lg:mb-16">
          Start where you are.
        </h2>

        {/* 3 Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <Link
              key={idx}
              href={card.href}
              className={`rounded-2xl p-7 sm:p-8 transition-all flex flex-col justify-between min-h-[190px] group cursor-pointer ${
                card.isPrimary
                  ? "bg-[#0B6657] text-white hover:bg-[#09574a] shadow-md hover:shadow-lg"
                  : "bg-white border border-gray-200/80 text-[#0D1C27] hover:border-gray-400 hover:shadow-sm"
              }`}
            >
              <div>
                <span
                  className={`text-xs font-semibold tracking-wide block mb-4 ${
                    card.isPrimary ? "text-[#80E5BA]" : "text-[#718796]"
                  }`}
                >
                  {card.tag}
                </span>

                <h3
                  className={`text-xl sm:text-2xl font-bold leading-snug transition-transform group-hover:translate-x-0.5 ${
                    card.isPrimary ? "text-white" : "text-[#0D1C27]"
                  }`}
                >
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
