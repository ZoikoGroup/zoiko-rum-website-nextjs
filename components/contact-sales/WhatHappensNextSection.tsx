"use client";

import React from "react";
import Image from "next/image";

interface StepCard {
  stepNumber: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const STEP_CARDS: StepCard[] = [
  {
    stepNumber: "1",
    title: "Receipt",
    description:
      "You see confirmation and a reference once the request is recorded.",
    imageSrc: "/images/sale/7.png",
    imageAlt: "Intake officer recording incoming commercial inquiry",
  },
  {
    stepNumber: "2",
    title: "Routing",
    description:
      "Your topic routes the inquiry to the approved commercial owner.",
    imageSrc: "/images/sale/8.png",
    imageAlt:
      "Infrastructure specialist routing request through commercial systems",
  },
  {
    stepNumber: "3",
    title: "Correction",
    description:
      "If you need to correct something, reply via the approved route — no duplicate forms.",
    imageSrc: "/images/sale/9.png",
    imageAlt: "Operations lead reviewing and adjusting inquiry details",
  },
  {
    stepNumber: "4",
    title: "Next step",
    description:
      "Any follow-up depends on the applicable sales process — no response time is promised.",
    imageSrc: "/images/sale/10.png",
    imageAlt: "Commercial manager managing next steps in evaluation workflow",
  },
];

export default function WhatHappensNextSection() {
  return (
    <section
      id="what-happens-next"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHAT HAPPENS NEXT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Clear steps — <span className="text-[#0E5A44]">no</span> <br />
            <span className="text-[#0E5A44]">timing promises.</span>
          </h2>
        </div>

        {/* 4-Column Workflow Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {STEP_CARDS.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-white rounded-[28px] border border-black/10 shadow-[0_4px_16px_#0000001A] flex flex-col justify-between group overflow-visible"
            >
              {/* Top Image Container */}
              <div className="relative w-full aspect-[16/11] bg-gray-900 rounded-t-[27px] overflow-hidden">
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Relative Content Divider Wrapper with Overlapping Circular Number Badge */}
              <div className="relative pt-6 px-6 pb-6 flex flex-col gap-2 grow justify-start bg-white rounded-b-[27px]">
                {/* Circular Number Badge straddling the seam */}
                <div className="absolute -top-5 right-6 z-20 w-10 h-10 rounded-full bg-[#0E5A44] border-2 border-white flex items-center justify-center text-white font-mono text-sm font-bold shadow-md">
                  {step.stepNumber}
                </div>

                <h3 className="text-lg font-bold text-[#111827]">
                  {step.title}
                </h3>

                <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
