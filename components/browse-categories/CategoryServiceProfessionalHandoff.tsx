"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CategoryServiceProfessionalHandoff() {
  const steps = [
    {
      id: "01",
      image: "/images/browse/22.png",
      title: "Start with a category",
      description: "Understand the discipline and its representative needs.",
      linkText: "Browse categories",
      href: "#categories",
    },
    {
      id: "02",
      image: "/images/browse/23.png",
      title: "Choose a service",
      description:
        "Pick the specific work you need, with a short explanation of each.",
      linkText: "Browse services",
      href: "#category-detail",
    },
    {
      id: "03",
      image: "/images/browse/24.png",
      title: "Evaluate professionals & firms",
      description:
        "Review profile-level verification, experience and fit — context preserved.",
      linkText: "Find professionals",
      href: "#registry",
    },
  ];

  return (
    <section
      id="handoff"
      className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              CATEGORY DISCOVERY HANDOFF
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Category &rarr; service{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              &rarr; professional.
            </span>
          </h1>
        </div>

        {/* 3 Steps Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center w-full">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="relative rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-[0_4px_12px_#0000001A] bg-[#0B0F17] flex flex-col justify-between p-8 sm:p-10 min-h-[440px] lg:min-h-[480px] group">
                {/* Background Image with Dark Overlay Gradient */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/40 to-transparent" />
                </div>

                {/* Top ID Number */}
                <div className="relative z-10">
                  <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#36B3A8] opacity-90">
                    {step.id}
                  </span>
                </div>

                {/* Bottom Content Card */}
                <div className="relative z-10 flex flex-col gap-3 mt-auto">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                    {step.description}
                  </p>

                  <div className="pt-2">
                    <a
                      href={step.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#36B3A8] transition-colors"
                    >
                      {step.linkText}
                      <ArrowRight className="w-3.5 h-3.5 text-[#36B3A8]" />
                    </a>
                  </div>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
