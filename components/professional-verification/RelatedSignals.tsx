import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SignalCard {
  tag: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SIGNAL_CARDS: SignalCard[] = [
  {
    tag: "EXPERIENCE SIGNALS",
    title: "Reviews & Reputation",
    description: "Complements verification — never replaces it.",
    linkText: "Reviews & Reputation",
    href: "/reviews-reputation",
    imageSrc: "/images/tech/14.png",
    imageAlt: "People having a professional discussion in a modern office",
  },
  {
    tag: "CONTESTED FACTS",
    title: "Dispute Resolution",
    description: "An open dispute isn't a finding of fault.",
    linkText: "Dispute Resolution",
    href: "/dispute-resolution",
    imageSrc: "/images/cons/1.png",
    imageAlt:
      "Professional reviewing documents on a laptop in a quiet workspace",
  },
  {
    tag: "SAFETY & INTEGRITY",
    title: "Report a Concern",
    description: "A governed route for misrepresentation or safety issues.",
    linkText: "Report a Concern",
    href: "/report-a-concern",
    imageSrc: "/images/cons/11.png",
    imageAlt:
      "Modern structured interior representing platform safety and integrity",
  },
] as const;

export default function RelatedSignals() {
  return (
    <section
      id="related-signals"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                RELATED TRUST SIGNALS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Reviews, disputes and concerns{" "}
              <span className="text-[#0E5A44]">
                answer different questions.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            None of these silently becomes professional verification state.
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SIGNAL_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[360px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group"
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

              {/* Card Content */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-2">
                  {card.tag}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white hover:text-[#9ED6CF] transition-colors"
                >
                  <span>{card.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
