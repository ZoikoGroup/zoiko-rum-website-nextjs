import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function SeeWhatsReadyWhatsBlockedAndWhy() {
  const cards = [
    {
      label: "ENTERPRISE",
      title: "Explore Enterprise",
      href: "#",
    },
    {
      label: "DEMO",
      title: "Request a Demo",
      href: "#",
    },
    {
      label: "SPECIALIST",
      title: "Approval Workflows",
      href: "#",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col items-center">
        {/* Main Large Rounded Dark Container with Background Image */}
        <div className="relative rounded-[2.5rem] overflow-hidden border border-[#E6E2D8] shadow-2xl w-full bg-[#0B0F17] p-8 sm:p-12 lg:p-16 flex flex-col justify-between min-h-[480px] lg:min-h-[520px]">
          {/* Background Image Layer with Dark Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/eng/18.png"
              alt="See what's ready, what's blocked and why"
              fill
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F151BE0] via-[#0F151B8C] to-[#0F151B33]" />
          </div>

          {/* Top Section Content */}
          <div className="relative z-10 max-w-2xl flex flex-col gap-6">
            {/* Top Tag */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#36B3A8]"></span>
              <span className="text-[#36B3A8] text-xs font-semibold tracking-[0.2em] uppercase">
                GET STARTED
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08]">
              See what&apos;s ready,{" "}
              <span className="text-[#9ED6CF] block">
                what&apos;s blocked and why.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-xl leading-relaxed">
              Explore enterprise controls, request a demo, or dive into a
              specialist capability.
            </p>
          </div>

          {/* Bottom Navigation Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 max-w-3xl">
            {cards.map((card, index) => (
              <a
                key={index}
                href={card.href}
                className="bg-[#0F151B80] hover:bg-[#141B22] border border-white/15 hover:border-[#36B3A8]/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all group shadow-lg"
              >
                <span className="font-mono text-[9px] text-[#9CA3AF] tracking-widest uppercase">
                  {card.label}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#36B3A8] transition-colors">
                    {card.title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#36B3A8] transition-colors flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Disclaimer Legal Footer Text */}
        <p className="text-[11px] text-[#777777] text-center max-w-4xl mt-12 leading-relaxed">
          ZoikoRum provides marketplace and engagement infrastructure. Control
          status can reflect configured requirements and authoritative source
          state, but does not replace legal, regulatory, procurement or
          professional judgment. Controls can vary by jurisdiction, service,
          organization policy and engagement context.
        </p>
      </div>
    </section>
  );
}
