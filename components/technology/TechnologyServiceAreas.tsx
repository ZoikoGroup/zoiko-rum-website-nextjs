import React from "react";
import Image from "next/image";

interface ServiceAreaCard {
  title: string;
  description: string;
  notImpliedText: string;
  imageSrc: string;
  imageAlt: string;
}

const SERVICE_AREA_CARDS: ServiceAreaCard[] = [
  {
    title: "Software",
    description: "Approved software taxonomy with live inventory.",
    notImpliedText:
      "Not implied: language mastery, code quality, delivery speed or production outcomes.",
    imageSrc: "/images/tech/2.png",
    imageAlt: "Laptop on wooden desk representing Software service area",
  },
  {
    title: "AI/ML",
    description: "Approved AI/ML taxonomy and source-backed evidence.",
    notImpliedText:
      "Not implied: model accuracy, safety, compliance, vendor partnership or autonomous decision authority.",
    imageSrc: "/images/tech/3.png",
    imageAlt:
      "Person working on laptop in cafe representing AI/ML service area",
  },
  {
    title: "Data",
    description: "Approved data services with evidence where source-backed.",
    notImpliedText:
      "Not implied: access to customer datasets, privacy compliance or analytic correctness.",
    imageSrc: "/images/tech/4.png",
    imageAlt:
      "Top-down view of developer at workstation representing Data service area",
  },
  {
    title: "Cloud",
    description: "Source-approved cloud and infrastructure scope.",
    notImpliedText:
      "Not implied: provider partnership, certification, migration success, uptime or privileged access.",
    imageSrc: "/images/tech/5.png",
    imageAlt:
      "Modern conference and office space representing Cloud service area",
  },
  {
    title: "Product",
    description: "Approved product taxonomy and current inventory.",
    notImpliedText:
      "Not implied: product-market fit, launch success or roadmap authority.",
    imageSrc: "/images/tech/6.png",
    imageAlt:
      "Team members collaborating with laptops representing Product service area",
  },
  {
    title: "Cybersecurity",
    description: "Approved taxonomy with source-backed professional evidence.",
    notImpliedText:
      "Not implied: authorization to test, exploit or access systems, or vulnerability-free outcomes.",
    imageSrc: "/images/tech/7.png",
    imageAlt: "Studio interior representing Cybersecurity service area",
  },
] as const;

export default function TechnologyServiceAreas() {
  return (
    <section
      id="service-areas"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SERVICE AREAS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Browse live Technology{" "}
              <span className="text-[#0E5A44]">service areas.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Category availability, skills, certifications and engagement
            features can vary by current marketplace inventory and product
            context. Representative examples — not a complete taxonomy.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREA_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[360px] sm:min-h-[400px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 bg-gray-900 group"
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />

              {/* Bottom Content Group */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-1.5">
                  REPRESENTATIVE AREA
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs text-gray-200 font-medium leading-relaxed mb-4">
                  {card.description}
                </p>

                {/* Dashed Top Border "Not Implied" Footer */}
                <div className="pt-3 border-t border-dashed border-white/20 w-full">
                  <p className="text-[10.5px] text-[#E6C98F] leading-relaxed font-normal">
                    {card.notImpliedText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
