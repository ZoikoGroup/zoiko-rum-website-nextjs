import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function GetStarted() {
  const ctaCards = [
    {
      role: "BUYERS",
      title: "Find Professionals",
      href: "#",
    },
    {
      role: "PROFESSIONALS",
      title: "Become a Professional",
      href: "#",
    },
    {
      role: "ENTERPRISE",
      title: "Enterprise Access",
      href: "#",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-white py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col items-center">
        {/* Main Hero CTA Card with Background Image */}
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-xl min-h-[520px] p-8 sm:p-12 lg:p-16 flex flex-col justify-between mb-8">
          {/* Background Image */}
          <Image
            src="/images/statement/39.png"
            alt="Define the work. Keep it visible."
            fill
            className="object-cover object-center"
            priority
          />

          {/* Dark Overlay Gradient for Optimal Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/40 z-0" />

          {/* Top Content Wrapper */}
          <div className="relative z-10 max-w-2xl flex flex-col">
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#2DD4BF]"></span>
              <span className="text-[#2DD4BF] text-xs font-semibold tracking-[0.2em] uppercase">
                GET STARTED
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-left tracking-tight max-w-120 leading-[1.1] mb-6">
              Define the work.{" "}
              <span className="text-[#6EE7B7] font-semibold block sm:inline">
                Keep it visible.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-lg">
              Find a professional, offer your expertise, or standardize SOWs
              across your organization.
            </p>
          </div>

          {/* Bottom Action Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 max-w-3xl">
            {ctaCards.map((card, index) => (
              <a
                key={index}
                href={card.href}
                className="bg-black/35 hover:bg-black/50 backdrop-blur-md border border-white/15 hover:border-white/30 rounded-2xl p-5 transition-all duration-200 group flex flex-col justify-between"
              >
                <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-3 block">
                  {card.role}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white group-hover:text-[#6EE7B7] transition-colors">
                    {card.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:text-[#6EE7B7] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer Legal Disclaimer */}
        <p className="text-[#777777] text-xs leading-relaxed text-center max-w-3xl">
          ZolkoRum provides marketplace and professional-engagement
          infrastructure and does not provide legal advice or guarantee that a
          SOW is enforceable. Legal effect depends on the applicable terms,
          parties and jurisdiction.
        </p>
      </div>
    </section>
  );
}
