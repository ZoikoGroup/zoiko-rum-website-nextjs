"use client";

import React from "react";
import Image from "next/image";

export default function FourThingsAProfessionalNeedsToKnow() {
  const requirementPillars = [
    {
      id: "01",
      image: "/images/post/2.png",
      title: "Outcome",
      description: "What result do you need — in plain language?",
    },
    {
      id: "02",
      image: "/images/post/3.png",
      title: "Context",
      description:
        "What's the current situation a professional should understand?",
    },
    {
      id: "03",
      image: "/images/post/4.png",
      title: "Constraints",
      description:
        "Timing, location, expertise or eligibility conditions that genuinely matter.",
    },
    {
      id: "04",
      image: "/images/post/5.png",
      title: "Evidence",
      description:
        "Only the files and detail needed — remove secrets and unnecessary sensitive data.",
    },
  ];

  return (
    <section
      id="guidance"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Section Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              WHAT MAKES A USEFUL REQUIREMENT
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Four things{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              a professional needs to know.
            </span>
          </h1>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {requirementPillars.map((item) => (
            <div
              key={item.id}
              className="relative rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-[0_4px_12px_#0000001A] bg-[#0B0F17] flex flex-col justify-between p-8 min-h-[340px] group transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Background Image Container */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/40 to-transparent" />
              </div>

              {/* Bottom Card Body */}
              <div className="relative z-10 flex flex-col gap-2 mt-auto">
                <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#9ED6CF]">
                  {item.id}
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
