import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SpecialistCard {
  kicker: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SPECIALIST_CARDS: SpecialistCard[] = [
  {
    kicker: "DATA PROTECTION",
    title: "How data is protected",
    description: "Data-handling detail and safeguards.",
    linkText: "Data Protection →",
    href: "/data-protection",
    imageSrc: "/images/sec/19.png",
    imageAlt: "Modern studio interior representing data protection",
  },
  {
    kicker: "PRIVACY CENTER",
    title: "Notices & rights",
    description: "Privacy notices and applicable rights.",
    linkText: "Privacy Center →",
    href: "/privacy-center",
    imageSrc: "/images/sec/15.png",
    imageAlt: "Meeting space representing privacy notices and rights",
  },
  {
    kicker: "TRUST & SAFETY",
    title: "Professional verification",
    description: "Identity, credential and eligibility for professionals.",
    linkText: "Verification →",
    href: "/verification",
    imageSrc: "/images/sec/16.png",
    imageAlt: "Professional portrait representing trust and verification",
  },
  {
    kicker: "PAYMENT SECURITY",
    title: "Suspicious payment activity",
    description: "Routed through Payment Support.",
    linkText: "Payment Support →",
    href: "/payment-support",
    imageSrc: "/images/sec/17.png",
    imageAlt: "Professional smiling representing payment security support",
  },
] as const;

const DO_NOT_SEND_TAGS = [
  "Passwords",
  "Authentication secrets",
  "Exploit details in general forms",
  "Unnecessary sensitive data",
] as const;

export default function ResponsibleDisclosureAndSpecialists() {
  return (
    <section
      id="responsible-disclosure"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Banner Card (#F4EAD7 Background) */}
        <div className="bg-[#F4EAD7] rounded-[32px] p-6 sm:p-10 lg:p-12 border border-[#E5D7BF] shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Text & Actions Group */}
          <div className="max-w-3xl flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#855B14]" />
              <span className="text-xs font-semibold tracking-widest text-[#855B14] uppercase font-mono">
                RESPONSIBLE DISCLOSURE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[48px] max-w-xl font-semibold tracking-tight text-[#111827] leading-[1.08] mb-4">
              Found a possible security vulnerability? <br />
              <span className="text-[#0E5A44]">Use the security route.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mb-6 max-w-xl">
              Potential platform vulnerabilities should go through Responsible
              Disclosure so sensitive technical detail is handled by the
              appropriate security process.
            </p>

            {/* Strikethrough/Pill Chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {DO_NOT_SEND_TAGS.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-white text-[#374151] line-through decoration-[#855B14]/60 text-[11px] font-medium font-mono px-3 py-1.5 rounded-full border border-black/5"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/responsible-disclosure"
              className="bg-[#111827] hover:bg-black text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
            >
              Responsible Disclosure
            </Link>
          </div>

          {/* Right Image Container */}
          <div className="w-full lg:w-auto shrink-0">
            <div className="relative w-full lg:w-[380px] aspect-[4/3] rounded-3xl overflow-hidden shadow-md border border-black/10 bg-gray-200">
              <Image
                src="/images/sec/14.png"
                alt="Developer working on laptop outdoors"
                fill
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Section: Security vs Privacy, Trust & Governance */}
        <div>
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SECURITY VS PRIVACY, TRUST & GOVERNANCE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-xl">
              The right specialist <br />
              <span className="text-[#0E5A44]">for each question.</span>
            </h2>
          </div>

          {/* 4 Column Specialist Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SPECIALIST_CARDS.map((card, index) => (
              <div
                key={index}
                className="relative w-full min-h-[380px] rounded-[28px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 bg-gray-900 group"
              >
                {/* Background Image */}
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* Bottom Overlay Content */}
                <div className="relative z-10 flex flex-col items-start">
                  <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase font-mono mb-1.5">
                    {card.kicker}
                  </span>

                  <h3 className="text-base font-bold text-white mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs text-gray-300 font-normal leading-relaxed mb-4">
                    {card.description}
                  </p>

                  <Link
                    href={card.href}
                    className="text-xs font-semibold text-white hover:text-[#9ED6CF] transition-colors font-mono"
                  >
                    {card.linkText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
