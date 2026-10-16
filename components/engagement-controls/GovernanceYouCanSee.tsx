import React from "react";
import Image from "next/image";
import { AlignLeft, Key, Layers, RefreshCw } from "lucide-react";

export default function GovernanceYouCanSee() {
  const cards = [
    {
      image: "/images/statement/8.png",
      icon: <AlignLeft className="w-4 h-4 text-[#0A6660]" />,
      title: "Explicit requirements",
      description:
        "Know which requirements apply before they become late-stage blockers.",
      footerTag: "Applicable-control list",
    },
    {
      image: "/images/statement/9.png",
      icon: <Key className="w-4 h-4 text-[#0A6660]" />,
      title: "Clear authority",
      description:
        "See who can decide, approve or accept — and which version they are deciding.",
      footerTag: "Authority / decision card",
    },
    {
      image: "/images/milestone/2.png",
      icon: <Layers className="w-4 h-4 text-[#0A6660]" />,
      title: "Connected evidence",
      description:
        "Keep the source, decision and change history connected to the engagement.",
      footerTag: "Activity / event trail",
    },
    {
      image: "/images/statement/11.png",
      icon: <RefreshCw className="w-4 h-4 text-[#0A6660]" />,
      title: "Change-aware governance",
      description:
        "Material changes can trigger re-evaluation instead of silently reusing stale decisions.",
      footerTag: "Delta + stale-state banner",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              WHAT YOU GAIN
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.08]">
            Governance you can see —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              without compliance theater.
            </span>
          </h1>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden flex flex-col justify-between"
            >
              {/* Top Image Preview */}
              <div className="relative aspect-[16/10] w-full bg-neutral-200 border-b border-[#E6E2D8]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col gap-4">
                {/* Icon Box */}
                <div className="w-9 h-9 rounded-xl bg-[#EAF2F0] border border-[#C5DFDC] flex items-center justify-center">
                  {card.icon}
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-semibold text-[#1A1A1A]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#555555] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Tag */}
              <div className="px-6 py-4 border-t border-[#F2EFE9] bg-[#F9F8F5]/50">
                <span className="font-mono text-[10px] text-[#777777] uppercase tracking-wider block">
                  {card.footerTag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
