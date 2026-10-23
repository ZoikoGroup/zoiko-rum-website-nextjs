import React from "react";
import Image from "next/image";

interface StepCard {
  number: number;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const WORKFLOW_STEPS: StepCard[] = [
  {
    number: 1,
    title: "See what applies",
    description:
      "Applicable checks resolve from your subject type, services, market and approved rules.",
    imageSrc: "/images/tech/12.png",
    imageAlt: "User reviewing requirements at desk",
  },
  {
    number: 2,
    title: "Submit securely",
    description:
      "Evidence is requested with purpose and visibility explained — and never shown publicly.",
    imageSrc: "/images/cons/6.png",
    imageAlt: "Laptop displaying secure submission interface",
  },
  {
    number: 3,
    title: "Authoritative review",
    description:
      "The submitted version is reviewed; if more is needed, the next action is explicit.",
    imageSrc: "/images/prof/3.png",
    imageAlt: "Review session between team members",
  },
  {
    number: 4,
    title: "Stay current",
    description:
      "Dimension states can expire, go stale or need refresh as facts change.",
    imageSrc: "/images/prof/4.png",
    imageAlt: "Modern office representing ongoing compliance and currency",
  },
] as const;

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                HOW VERIFICATION WORKS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              One authoritative workflow{" "}
              <span className="text-[#0E5A44]">— no shortcuts.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            No processing time is promised unless an approved service level
            exists. Support never silently bypasses verification authority.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-[28px] border border-black/10 shadow-sm flex flex-col justify-between overflow-hidden relative"
            >
              {/* Top Section: Zero-padding Image Container */}
              <div className="relative w-full aspect-[5/3]">
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />

                {/* Circular Green Number Badge Overlapping Border Line */}
                <div className="absolute -bottom-5 right-6 w-10 h-10 rounded-full bg-[#0E5A44] text-white flex items-center justify-center font-bold text-sm shadow-md z-10 border-2 border-white">
                  {step.number}
                </div>
              </div>

              {/* Bottom Section: Content Area */}
              <div className="p-6 pt-8 flex flex-col flex-grow justify-start">
                <h3 className="text-lg font-bold text-[#111827] mb-2.5 leading-snug">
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
