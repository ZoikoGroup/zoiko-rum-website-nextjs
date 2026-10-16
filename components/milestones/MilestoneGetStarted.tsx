import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function MilestoneGetStarted() {
  const ctaCards = [
    {
      role: "BUYERS",
      action: "Find expertise",
      href: "#",
    },
    {
      role: "PROFESSIONALS",
      action: "Join as a Professional",
      href: "#",
    },
    {
      role: "ENTERPRISE",
      action: "Enterprise Access",
      href: "#",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col items-center">
        {/* Main Banner Card */}
        <div className="relative w-full rounded-3xl overflow-hidden min-h-[500px] lg:min-h-[560px] flex flex-col justify-between p-8 sm:p-12 lg:p-16 border border-[#E6E2D8] shadow-sm">
          {/* Background Image with Dark Overlay */}
          <Image
            src="/images/milestone/15.png"
            alt="Get started with milestones"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30 z-0" />

          {/* Top Hero Content */}
          <div className="relative z-10 max-w-2xl flex flex-col">
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-white/60"></span>
              <span className="text-white/80 text-xs font-semibold tracking-[0.2em] uppercase">
                GET STARTED
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.1] mb-6">
              Clear stages.{" "}
              <span className="text-[#6EE7B7] block sm:inline">
                Accepted evidence.
              </span>
            </h1>

            {/* Subheading Description */}
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-xl">
              Find expertise, join as a professional, or govern milestones
              across your organization.
            </p>
          </div>

          {/* Bottom Glassmorphism CTA Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl pt-12">
            {ctaCards.map((card, index) => (
              <a
                key={index}
                href={card.href}
                className="bg-[#0F151B80] hover:bg-black/60 rounded-2xl p-5 border border-white/15 transition-all duration-200 flex flex-col justify-between group"
              >
                <span className="font-mono text-[10px] text-white/60 tracking-widest uppercase block mb-3">
                  {card.role}
                </span>
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-white group-hover:text-[#6EE7B7] transition-colors">
                  <span>{card.action}</span>
                  <ArrowRight className="w-4 h-4 text-white/80 group-hover:text-[#6EE7B7] group-hover:translate-x-1 transition-all" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer Disclaimer Text */}
        <p className="text-[11px] text-[#777777] text-center max-w-3xl mt-8 leading-relaxed">
          Milestones provide clarity and traceability, not certainty of outcome.
          Acceptance is not payment, legal completion or a dispute waiver;
          availability depends on engagement configuration.
        </p>
      </div>
    </section>
  );
}
