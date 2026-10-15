import React from "react";
import Image from "next/image";

export default function GlobalRegulatedGuardrails() {
  const cards = [
    {
      title: "Jurisdiction varies",
      description:
        "Services, contract structures, eligibility, privacy, tax, currency and payment capabilities can vary.",
    },
    {
      title: "No generic success",
      description:
        "If a jurisdiction-specific structure is unavailable, we say so or route to the supported alternative.",
    },
    {
      title: "Location ≠ eligibility",
      description:
        "Professional location/work mode is shown separately from service eligibility.",
    },
    {
      title: "Infrastructure, not advice",
      description:
        "ZolkoRum is not the underlying legal, accounting, tax or investment adviser.",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-white py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full">
        {/* Main Banner Container with Background Image */}
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-xl min-h-[480px] p-8 sm:p-12 lg:p-16 flex items-center">
          {/* Background Image */}
          <Image
            src="/images/statement/35.png"
            alt="Global and Regulated-Service Guardrails"
            fill
            className="object-cover object-center"
            priority
          />

          {/* Dark Overlay Gradient for Optimal Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50 z-0" />

          {/* Content Wrapper */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Heading Section */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Top Tag */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[1px] bg-[#2DD4BF]"></span>
                <span className="text-[#2DD4BF] text-xs font-semibold tracking-[0.2em] uppercase">
                  GLOBAL & REGULATED-SERVICE GUARDRAILS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-left tracking-tight leading-[1.1]">
                Same structure.{" "}
                <span className="text-[#6EE7B7] font-semibold block">
                  Not the same legal effect everywhere.
                </span>
              </h1>
            </div>

            {/* Right Column: 2x2 Glassmorphism Feature Cards Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg flex flex-col justify-start"
                >
                  <h3 className="text-base font-semibold text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
