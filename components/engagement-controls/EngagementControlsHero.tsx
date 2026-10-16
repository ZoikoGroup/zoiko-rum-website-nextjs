import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function EngagementControlsHero() {
  const bottomCards = [
    {
      image: "/images/statement/4.png",
      badge: "AGREED SCOPE",
    },
    {
      image: "/images/statement/5.png",
      badge: "CLEAR WORKSPACE",
    },
    {
      image: "/images/statement/6.png",
      badge: "SHARED REVIEW",
    },
    {
      image: "/images/statement/7.png",
      badge: "CONNECTED RECORD",
      solidBg: false,
    },
  ];

  const features = [
    "Source-linked states",
    "Explicit authority",
    "Version-aware decisions",
    "Durable evidence",
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid: Top Content & Main Right Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full mb-16">
          {/* Left Column: Headings & CTA */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Top Tag */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                ENGAGEMENT CONTROLS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              Make every engagement rule, decision and blocker{" "}
              <span className="text-[#0A6660] font-semibold">visible.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-[#555555] max-w-xl leading-relaxed">
              ZoikoRum connects policy, authority, trust, scope, delivery and
              payment dependencies to the engagement they govern — so teams can
              understand what is ready, what needs action and why.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 flex-wrap">
              <a
                href="#"
                className="bg-[#0A6660] hover:bg-[#08524D] text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm flex items-center gap-2"
              >
                Explore Enterprise
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                className="bg-white hover:bg-neutral-50 text-[#1A1A1A] border border-[#E2DDD3] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                Request a Demo
              </a>
              <a
                href="#"
                className="text-xs font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors flex items-center gap-1.5"
              >
                See the control framework
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Feature Bullets */}
            <div className="flex items-center gap-6 flex-wrap pt-2">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A6660]" />
                  <span className="text-xs font-medium text-[#333333]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Main Hero Image */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-square w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/eng/1.png"
              alt="Engagement Controls Workspace"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Bottom 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {bottomCards.map((card, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden aspect-[16/11] border border-[#E6E2D8] shadow-sm flex items-end p-6 ${
                card.solidBg ? "bg-[#E2DDD3]" : "bg-neutral-200"
              }`}
            >
              {!card.solidBg && card.image && (
                <Image
                  src={card.image}
                  alt={card.badge}
                  fill
                  className="object-cover"
                />
              )}
              {!card.solidBg && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              )}

              <span className="relative z-10 px-3 py-1.5 rounded-xl bg-[#1A1A1A]/85 backdrop-blur-md text-[10px] font-mono tracking-wider font-semibold text-white shadow-sm uppercase">
                {card.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
