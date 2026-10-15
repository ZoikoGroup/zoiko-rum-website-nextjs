import React from "react";
import Image from "next/image";
import { AlignLeft, Box, Users, Clock, Link2 } from "lucide-react";

export default function WhyAStructuredSow() {
  const cards = [
    {
      image: "/images/statement/8.png",
      icon: <AlignLeft className="w-5 h-5 text-[#0A6660]" />,
      title: "Scope clarity",
      description: "Make included work, exclusions and dependencies explicit.",
      footer: "Structured scope list",
    },
    {
      image: "/images/statement/9.png",
      icon: <Box className="w-5 h-5 text-[#0A6660]" />,
      title: "Delivery clarity",
      description:
        "Define expected outputs and acceptance context before work begins.",
      footer: "Deliverable + acceptance reference",
    },
    {
      image: "/images/statement/10.png",
      icon: <Users className="w-5 h-5 text-[#0A6660]" />,
      title: "Shared responsibility",
      description: "Separate buyer inputs from professional obligations.",
      footer: "Two-column responsibilities",
    },
    {
      image: "/images/statement/11.png",
      icon: <Clock className="w-5 h-5 text-[#0A6660]" />,
      title: "Version clarity",
      description: "Know which version is current and what changed.",
      footer: "Version timeline + compare",
    },
    {
      image: "/images/statement/12.png",
      icon: <Link2 className="w-5 h-5 text-[#0A6660]" />,
      title: "Connected engagement",
      description:
        "Keep the SOW linked to contract, approvals, delivery and records.",
      footer: "Source-linked relationship rail",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-[1px] bg-[#0A6660]"></span>
          <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
            WHY A STRUCTURED SOW
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl max-w-180 font-semibold text-left tracking-tight max-w-4xl leading-[1.1] mb-16">
          Five practical problems,{" "}
          <span className="text-[#0A6660] font-semibold block sm:inline">
            solved in one place.
          </span>
        </h1>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E6E2D8] flex flex-col justify-between"
            >
              {/* Top Image Container with Overlapping Icon Badge */}
              <div className="relative aspect-[16/10] w-full bg-neutral-100 overflow-visible">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
                {/* Icon Badge overlapping the bottom edge of the image */}
                <div className="absolute -bottom-5 left-6 w-10 h-10 rounded-xl bg-[#EAF2F0] border-2 border-white flex items-center justify-center shadow-sm z-10">
                  {card.icon}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 pt-8 flex flex-col flex-grow justify-between">
                <div>
                  {/* Title */}
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#555555] text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                {/* Footer / Subtext */}
                <div>
                  <div className="w-full h-[1px] bg-[#EAE6DD] mb-4"></div>
                  <span className="font-mono text-[11px] text-[#6B7280] tracking-tight">
                    {card.footer}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
