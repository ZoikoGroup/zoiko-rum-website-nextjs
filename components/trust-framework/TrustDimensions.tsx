import React from "react";
import Image from "next/image";

interface DimensionCard {
  tag: string;
  title: string;
  question: string;
  neverClause: string;
  imageSrc: string;
  imageAlt: string;
  colSpanClass: string;
}

const BADGES = [
  "One trust score",
  '"Fully verified"',
  '"Safe professional"',
  "Green = universally safe",
] as const;

const DIMENSION_CARDS: DimensionCard[] = [
  // First Row
  {
    tag: "VERIFICATION",
    title: "Identity",
    question:
      "Was the identity evidence required for this subject and market completed?",
    neverClause: "Never: standing in for a credential or eligibility.",
    imageSrc: "/images/trust/9.png",
    imageAlt: "Team analyzing financial charts and identity metrics on screen",
    colSpanClass: "lg:col-span-2", // Spans 2 columns of 3 in the first row
  },
  {
    tag: "VERIFICATION",
    title: "Credential",
    question: "Was a defined credential checked for a stated scope?",
    neverClause: 'Never: "all credentials verified."',
    imageSrc: "/images/trust/11.png",
    imageAlt: "Team members checking technical credentials",
    colSpanClass: "lg:col-span-1",
  },
  // Second Row
  {
    tag: "VERIFICATION",
    title: "Standing & eligibility",
    question: "Is the professional eligible for this service and jurisdiction?",
    neverClause: "Never: universal legal authorization.",
    imageSrc: "/images/trust/12.png",
    imageAlt: "Professional checking compliance on laptop",
    colSpanClass: "lg:col-span-1",
  },
  {
    tag: "EXPERIENCE",
    title: "Reviews & reputation",
    question: "What prior marketplace experience is available, with recency?",
    neverClause: "Never: verification or a guarantee of quality.",
    imageSrc: "/images/trust/2.png",
    imageAlt: "Colleagues reviewing client feedback and marketplace ratings",
    colSpanClass: "lg:col-span-1",
  },
  {
    tag: "PROCESS",
    title: "Safety & process",
    question: "Is there an open dispute or concern process?",
    neverClause: "Never: a finding of fault or misconduct.",
    imageSrc: "/images/trust/10.png",
    imageAlt: "Team discussing process governance and platform safety",
    colSpanClass: "lg:col-span-1",
  },
] as const;

export default function TrustDimensions() {
  return (
    <section
      id="trust-dimensions"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                WHAT THE TRUST FRAMEWORK MEANS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Trust is more useful when <br />
              <span className="text-[#0E5A44]">
                the evidence stays specific.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-md leading-relaxed">
            Identity, credentials, professional standing, service eligibility,
            reviews and safety processes answer different questions. ZoikoRum
            shows them as distinct dimensions with their source, scope and
            currentness — never one unexplained badge.
          </p>
        </div>

        {/* Never Collapsed Into Pills Row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono text-[#6B7280]">
            Never collapsed into:
          </span>
          {BADGES.map((badge, idx) => (
            <span
              key={idx}
              className="bg-white text-[#374151] border border-black/10 text-xs font-mono px-3.5 py-1.5 rounded-full shadow-2xs line-through text-opacity-80"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Section Sub-Header */}
        <div className="pt-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              TRUST DIMENSIONS
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
            Six families of signal.{" "}
            <span className="text-[#0E5A44]">
              Each answers its own question.
            </span>
          </h3>
        </div>

        {/* Custom Grid: 3-column base on large screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {DIMENSION_CARDS.map((card, index) => (
            <div
              key={index}
              className={`relative rounded-[32px] overflow-hidden min-h-[360px] shadow-md border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 ${card.colSpanClass}`}
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

              {/* Card Content Overlay */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-1.5">
                  {card.tag}
                </span>

                <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  {card.title}
                </h4>

                <p className="text-xs sm:text-sm text-gray-200 font-normal leading-relaxed mb-3">
                  {card.question}
                </p>

                <p className="text-[11px] font-mono text-gray-400">
                  {card.neverClause}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
