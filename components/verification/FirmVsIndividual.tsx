import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface FeaturePoint {
  text: string;
}

interface SubjectCard {
  kicker: string;
  title: string;
  features: FeaturePoint[];
  imageSrc: string;
  imageAlt: string;
}

const SUBJECT_CARDS: SubjectCard[] = [
  {
    kicker: "FIRM VERIFICATION",
    title: "The firm entity",
    features: [
      {
        text: "Authorized firm admins submit firm-level evidence within scope.",
      },
      { text: "A verified firm doesn't imply every individual is verified." },
      { text: "Affiliation is shown separately from verification." },
    ],
    imageSrc: "/images/verify/14.png",
    imageAlt: "Team of professionals collaborating in an office setting",
  },
  {
    kicker: "PROFESSIONAL VERIFICATION",
    title: "Each individual",
    features: [
      {
        text: "Individual evidence stays restricted, even under a firm admin.",
      },
      { text: "An individual's verification never certifies the firm." },
      { text: "Leaving a firm recomputes affiliation — history is kept." },
    ],
    imageSrc: "/images/verify/15.png",
    imageAlt: "Individual professional working on a laptop at a cafe workspace",
  },
] as const;

export default function FirmVsIndividual() {
  return (
    <section
      id="firm-vs-individual"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              FIRM VS INDIVIDUAL
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
            Separate subjects.{" "}
            <span className="text-[#0E5A44]">No implied inheritance.</span>
          </h2>
        </div>

        {/* 2-Column Grid of Subject Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {SUBJECT_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[460px] sm:min-h-[520px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-4 sm:p-6 bg-gray-900 group"
            >
              {/* Background Image with Dark Gradient Overlay */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Floating Bottom Details Container */}
              <div className="relative z-10 w-full bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-black/10">
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                  {card.kicker}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-[#111827] mb-4">
                  {card.title}
                </h3>

                {/* Feature Bullets List */}
                <div className="flex flex-col gap-2.5">
                  {card.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
