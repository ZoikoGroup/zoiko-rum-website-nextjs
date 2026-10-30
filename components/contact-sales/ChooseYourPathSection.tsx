"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PathCard {
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
  buttonStyle: "teal" | "white";
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const PATH_CARDS: PathCard[] = [
  {
    eyebrow: "COMMERCIAL INTAKE",
    title: "Talk to Sales",
    description:
      "Tell us what you are evaluating and we'll route the request through the approved sales process.",
    buttonText: "Start Sales Inquiry",
    buttonStyle: "teal",
    href: "#sales-inquiry",
    imageSrc: "/images/sale/3.png",
    imageAlt: "Professional reviewing commercial evaluation materials",
  },
  {
    eyebrow: "PRODUCT EVALUATION",
    title: "Request a Demo",
    description:
      "Use the dedicated demo path for a guided product/platform evaluation.",
    buttonText: "Request a Demo",
    buttonStyle: "white",
    href: "#demo",
    imageSrc: "/images/sale/4.png",
    imageAlt: "Team member preparing product demo setup",
  },
  {
    eyebrow: "ORGANIZATION-SCALE MODE",
    title: "Enterprise Access",
    description:
      "Explore procurement, governance, approvals, records and enterprise evaluation.",
    buttonText: "Explore Enterprise",
    buttonStyle: "white",
    href: "#enterprise",
    imageSrc: "/images/sale/5.png",
    imageAlt: "Enterprise professional analyzing procurement metrics",
  },
  {
    eyebrow: "ALREADY IN AN ENGAGEMENT?",
    title: "Get Support",
    description:
      "Choose the support route for your buyer, professional or enterprise context.",
    buttonText: "Choose Support Route",
    buttonStyle: "white",
    href: "#support",
    imageSrc: "/images/sale/6.png",
    imageAlt: "Client support team collaborating in modern office lounge",
  },
];

export default function ChooseYourPathSection() {
  return (
    <section
      id="choose-your-path"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CHOOSE YOUR PATH
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Choose the path that <br />
              <span className="text-[#0E5A44]">fits what you need.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-md leading-relaxed">
            Contact Sales is ZoikoRum&apos;s general commercial-coordination
            route for prospective buyers and organizations. It helps route a
            commercial question to the appropriate path without replacing
            Request a Demo, Enterprise Access, Support, Trust, Security,
            Privacy, Developers, Pricing or specialist engagement destinations.
          </p>
        </div>

        {/* 4-Column Overlay Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {PATH_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-[28px] min-h-[460px] bg-gray-900 border border-black/10 shadow-[0_4px_16px_#0000002A] flex flex-col justify-end"
            >
              {/* Full Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
                priority
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F151BF0] to-[#0F151B26]" />

              {/* Text & Content Stack directly over Image */}
              <div className="relative z-10 p-6 flex flex-col justify-end h-full gap-2">
                {/* Top Eyebrow Label */}
                <div className="pt-2">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-[#34D1BF] uppercase px-2.5 py-1">
                    {card.eyebrow}
                  </span>
                </div>

                {/* Bottom Text & Action Button */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {card.title}
                    </h3>

                    <p className="text-xs text-gray-300 leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>

                  {/* Action Button */}
                  <div className="pt-2">
                    {card.buttonStyle === "teal" ? (
                      <Link
                        href={card.href}
                        className="w-full inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-[#34D1BF] hover:bg-[#2bc4b2] text-xs font-mono font-semibold text-[#111827] transition-all cursor-pointer shadow-md group/btn"
                      >
                        <span>{card.buttonText}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    ) : (
                      <Link
                        href={card.href}
                        className="w-full inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/90 hover:bg-white text-xs font-mono font-semibold text-[#111827] transition-all cursor-pointer shadow-md backdrop-blur-md group/btn"
                      >
                        <span>{card.buttonText}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
