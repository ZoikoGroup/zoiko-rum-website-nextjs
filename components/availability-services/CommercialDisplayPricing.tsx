import React from "react";
import Image from "next/image";

interface DisplayModeCard {
  title: string;
  formatText: string;
  description: string;
  calloutText: string;
  imageSrc: string;
  imageAlt: string;
}

const DISPLAY_MODE_CARDS: DisplayModeCard[] = [
  {
    title: "Rate",
    formatText: "[Rate] [CUR] / [unit]",
    description: "Where approved for the category, account and context.",
    calloutText: "Not necessarily the total project price.",
    imageSrc: "/images/avail/11.png",
    imageAlt: "Professional working on laptop outdoors",
  },
  {
    title: "Starting price",
    formatText: "From [price] [CUR]",
    description: "Where approved, clearly labelled as a starting point.",
    calloutText: "Never a guaranteed total.",
    imageSrc: "/images/avail/12.png",
    imageAlt: "Top-down view of professional working at clean workspace",
  },
  {
    title: "Contact for quote",
    formatText: "Contact for quote",
    description: "When pricing is contextual or policy requires it.",
    calloutText: "No implied response time.",
    imageSrc: "/images/avail/13.png",
    imageAlt: "Two people reviewing laptop together outdoors",
  },
  {
    title: "Hidden",
    formatText: "No price shown",
    description: "The fallback when no display is available.",
    calloutText: "No fabricated values or unapproved currency conversion.",
    imageSrc: "/images/avail/14.png",
    imageAlt: "Interior design studio space with modern seating",
  },
] as const;

export default function CommercialDisplayPricing() {
  return (
    <section
      id="pricing-display"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                COMMERCIAL DISPLAY
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-2xl">
              Show only what's allowed{" "}
              <span className="text-[#0E5A44]">— final terms come later.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Availability & Services owns the display mode — not the pricing
            model, fees, membership price or final engagement price.
          </p>
        </div>

        {/* 4 Column Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {DISPLAY_MODE_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Top Image Preview */}
                <div className="relative w-full aspect-[22/10] bg-gray-200">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>

                {/* Card Main Body Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#111827] mb-2">
                    {card.title}
                  </h3>

                  <span className="text-xs font-bold text-[#374151] font-mono block mb-3">
                    {card.formatText}
                  </span>

                  <p className="text-xs text-[#6B7280] leading-relaxed font-normal mb-6">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Bottom Callout Box (#F6F4EF / #F4EAD7 tint) */}
              <div className="px-6 pb-6">
                <div className="bg-[#F4EAD7] text-[#855B14] border border-[#E5D7BF] text-[11px] font-medium p-3 rounded-xl leading-snug">
                  {card.calloutText}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
