"use client";

import React from "react";
import Image from "next/image";

interface StepCard {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const GETTING_STARTED_STEPS: StepCard[] = [
  {
    number: "1",
    title: "Find the event",
    description: "Confirm it's in the current approved registry.",
    imageSrc: "/images/webhooks/3.png",
    imageAlt: "Developer working on laptop in modern office space",
  },
  {
    number: "2",
    title: "Read the payload",
    description: "Envelope and schema are implementation truth.",
    imageSrc: "/images/webhooks/4.png",
    imageAlt: "Developer reviewing schema on laptop at wooden desk",
  },
  {
    number: "3",
    title: "Verify deliveries",
    description: "Use only the source-defined verification method.",
    imageSrc: "/images/webhooks/5.png",
    imageAlt: "Architectural interior view of historic hall",
  },
  {
    number: "4",
    title: "Follow a guide",
    description: "Integration Guides show approved patterns.",
    imageSrc: "/images/webhooks/6.png",
    imageAlt: "Colleagues collaborating on webhook integration outdoors",
  },
];

export default function WebhookGettingStartedSection() {
  return (
    <section
      id="getting-started"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              GETTING STARTED
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            How to read webhook <br />
            <span className="text-[#0E5A44]">documentation.</span>
          </h2>
        </div>

        {/* 4-Column Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {GETTING_STARTED_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between"
            >
              {/* Top Image Container */}
              <div className="relative w-full aspect-[16/10] bg-gray-100">
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Green Number Circle Div positioned between Image and Content */}
              <div className="px-6 -mt-5 relative z-10 flex justify-end">
                <div className="w-10 h-10 rounded-full bg-[#0A6660] text-white flex items-center justify-center font-mono font-bold text-sm shadow-md ring-4 ring-white">
                  {step.number}
                </div>
              </div>

              {/* Bottom Content Body */}
              <div className="p-6 pt-2 flex flex-col gap-2">
                <h3 className="text-base font-bold text-[#111827]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#4B5563] font-normal leading-relaxed">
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
