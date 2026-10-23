import React from "react";
import Image from "next/image";
import Link from "next/link";

interface PathCard {
  tag: string;
  title: string;
  bullets: string[];
  buttonText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const PATH_CARDS: PathCard[] = [
  {
    tag: "CONTESTED ENGAGEMENT FACTS",
    title: "Dispute Resolution",
    bullets: [
      "Scope, delivery or acceptance disagreements",
      "Payment holds tied to the dispute",
      "Neutral status, no blame",
    ],
    buttonText: "Dispute Resolution",
    href: "/trust/disputes",
    imageSrc: "/images/trust/1.png",
    imageAlt: "Team resolving professional disagreements at workspace",
  },
  {
    tag: "SAFETY OR INTEGRITY CONCERNS",
    title: "Report a Concern",
    bullets: [
      "Harassment, impersonation, misrepresentation",
      "Reporting doesn't guarantee an outcome",
      "Reporter details handled by the process",
    ],
    buttonText: "Report a Concern",
    href: "/trust/report-concern",
    imageSrc: "/images/trust/6.png",
    imageAlt: "Colleagues reviewing safety and integrity reports",
  },
] as const;

export default function DisputesConcerns() {
  return (
    <section
      id="disputes-concerns"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                DISPUTES & CONCERNS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              When something goes wrong, use a governed path —{" "}
              <span className="text-[#0E5A44]">
                not an opaque trust penalty.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            An open case or allegation is not itself a finding of fault.
            Sensitive case information stays restricted to the process.
          </p>
        </div>

        {/* 2 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PATH_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full rounded-[32px] overflow-hidden min-h-[420px] sm:min-h-[460px] shadow-md border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group"
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

              {/* Content Overlay */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-1.5">
                  {card.tag}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {card.title}
                </h3>

                {/* Bullet Points */}
                <ul className="flex flex-col gap-1.5 mb-6">
                  {card.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed flex items-center gap-2"
                    >
                      <span className="text-gray-400">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <Link
                  href={card.href}
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-xs"
                >
                  {card.buttonText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
