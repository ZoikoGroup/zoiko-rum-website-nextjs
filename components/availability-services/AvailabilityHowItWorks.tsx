import React from "react";
import Image from "next/image";

interface StepCard {
  number: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

const STEPS: StepCard[] = [
  {
    number: "01",
    title: "Define services",
    imageSrc: "/images/avail/2.png",
    imageAlt: "Person defining services at desktop",
  },
  {
    number: "02",
    title: "Set where & how you work",
    imageSrc: "/images/avail/3.png",
    imageAlt: "Modern office setup showing work location",
  },
  {
    number: "03",
    title: "Set availability",
    imageSrc: "/images/avail/4.png",
    imageAlt: "Professional setting schedule at office pod",
  },
  {
    number: "04",
    title: "Choose allowed commercial display",
    imageSrc: "/images/avail/5.png",
    imageAlt: "Laptop displaying commercial terms configuration",
  },
  {
    number: "05",
    title: "Preview",
    imageSrc: "/images/avail/6.png",
    imageAlt: "Reviewing preview on laptop outdoor setup",
  },
  {
    number: "06",
    title: "Publish",
    imageSrc: "/images/avail/7.png",
    imageAlt: "Tablet device confirming published state",
  },
  {
    number: "07",
    title: "Keep current",
    imageSrc: "/images/avail/8.png",
    imageAlt: "Modern architectural office space",
  },
] as const;

export default function AvailabilityHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              HOW IT WORKS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] max-w-xl font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
            Seven steps{" "}
            <span className="text-[#0E5A44]">to an accurate presence.</span>
          </h2>
        </div>

        {/* 7-Card Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative w-full h-[250px] rounded-3xl overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-5 bg-gray-900 group"
            >
              {/* Background Image with Gradient Overlay */}
              <Image
                src={step.imageSrc}
                alt={step.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 14vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Bottom Overlay Content */}
              <div className="relative z-10 flex flex-col justify-end">
                <span className="text-[11px] font-bold text-[#9ED6CF] font-mono mb-1.5 block">
                  {step.number}
                </span>
                <h3 className="text-sm font-bold text-white leading-snug">
                  {step.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
