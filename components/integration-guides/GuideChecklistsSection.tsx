"use client";

import React from "react";
import Image from "next/image";

interface ChecklistStep {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const CHECKLIST_STEPS: ChecklistStep[] = [
  {
    number: "1",
    title: "State the intent",
    description: "Start from the outcome you need, not a product name.",
    imageSrc: "/images/webhooks/3.png",
    imageAlt: "Developer working at desk defining integration intent",
  },
  {
    number: "2",
    title: "Read the boundary",
    description: "Owners and boundaries are labelled on every diagram.",
    imageSrc: "/images/webhooks/2.png",
    imageAlt: "Reviewing source-controlled diagrams and boundaries",
  },
  {
    number: "3",
    title: "Follow the sequence",
    description: "Exact steps deep-link API and Webhook contracts.",
    imageSrc: "/images/webhooks/4.png",
    imageAlt: "Developer following sequence steps on laptop",
  },
  {
    number: "4",
    title: "Check readiness",
    description: "Verified prerequisites with their external owners.",
    imageSrc: "/images/why/6.png",
    imageAlt: "Team checking readiness and external owner prerequisites",
  },
];

export default function GuideChecklistsSection() {
  return (
    <section
      id="examples-checklists"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              EXAMPLES &amp; CHECKLISTS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Illustrative, synthetic <span className="text-[#0E5A44]">—</span>{" "}
            <br />
            <span className="text-[#0E5A44]">and source-qualified.</span>
          </h2>
        </div>

        {/* 4-Column Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {CHECKLIST_STEPS.map((step, idx) => (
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
