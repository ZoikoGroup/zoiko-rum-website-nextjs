import React from "react";
import Image from "next/image";
import { AlignLeft, Filter, Key, Layers, ArrowRight } from "lucide-react";

export default function MarketplaceSpeedProcurementDiscipline() {
  const cards = [
    {
      image: "/images/pro/2.png",
      icon: <AlignLeft className="w-4 h-4 text-[#0A6660]" />,
      title: "Marketplace access",
      description:
        "Source external professional expertise through the marketplace.",
      footerTag: "Find Professionals",
    },
    {
      image: "/images/pro/3.png",
      icon: <Filter className="w-4 h-4 text-[#0A6660]" />,
      title: "Buying rules",
      description: "Apply approved engagement requirements and policy context.",
      footerTag: "Policy Engine stays the source",
    },
    {
      image: "/images/pro/4.png",
      icon: <Key className="w-4 h-4 text-[#0A6660]" />,
      title: "Authority & approvals",
      description: "Route consequential decisions to authorized roles.",
      footerTag: "Approval Workflows",
    },
    {
      image: "/images/pro/5.png",
      icon: <Layers className="w-4 h-4 text-[#0A6660]" />,
      title: "Connected records",
      description:
        "Keep versions, decisions and evidence linked to the engagement.",
      footerTag: "Audit & Records",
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
              WHAT STAYS CONNECTED
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.08]">
            Marketplace speed,{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              procurement discipline.
            </span>
          </h1>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden flex flex-col justify-between relative"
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

              {/* Floating Icon overlapping between image and content */}
              <div className="px-6 -mt-5 relative z-10">
                <div className="w-10 h-10 rounded-[16px] bg-[#E1EEEB] border border-[#E6E2D8] shadow-sm flex items-center justify-center">
                  {card.icon}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 pt-3 flex flex-col gap-2">
                <h3 className="text-base font-semibold text-[#1A1A1A]">
                  {card.title}
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Card Footer Tag / Link */}
              <div className="px-6 py-4 border-t border-[#F2EFE9]">
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#0A6660] uppercase tracking-wider font-semibold hover:underline"
                >
                  {card.footerTag}
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
