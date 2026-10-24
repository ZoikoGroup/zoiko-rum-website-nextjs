"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SpecialistRoute {
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SPECIALIST_ROUTES: SpecialistRoute[] = [
  {
    title: "Dispute Resolution",
    description: "Contested engagement facts or outcomes.",
    linkText: "Dispute Resolution →",
    href: "#dispute-resolution",
    imageSrc: "/images/rep/9.png",
    imageAlt:
      "Digital tablet and coffee cup on wooden table representing contract dispute review",
  },
  {
    title: "Professional Verification",
    description: "Questions about verification status.",
    linkText: "Professional Verification →",
    href: "#professional-verification",
    imageSrc: "/images/rep/10.png",
    imageAlt:
      "Professional team handshaking in office confirming identity and credentials",
  },
  {
    title: "Security & disclosure",
    description: "Account compromise, phishing, vulnerabilities.",
    linkText: "Responsible Disclosure →",
    href: "#security-disclosure",
    imageSrc: "/images/rep/11.png",
    imageAlt:
      "Clean desk setup with laptop representing security and vulnerability reporting",
  },
  {
    title: "Payment & privacy",
    description: "Payment Support, Payment Security or Privacy Center.",
    linkText: "Payment Support →",
    href: "#payment-support",
    imageSrc: "/images/rep/12.png",
    imageAlt:
      "Two individuals collaborating outdoors discussing payment and privacy options",
  },
] as const;

export default function OtherRoutesSection() {
  return (
    <section
      id="other-routes"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHEN TO USE ANOTHER ROUTE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Some problems have <span className="text-[#0E5A44]">a more</span>{" "}
            <br />
            <span className="text-[#0E5A44]">precise specialist path.</span>
          </h2>
        </div>

        {/* 4 Specialist Route Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SPECIALIST_ROUTES.map((route, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between group"
            >
              {/* Top Image Box */}
              <div className="relative w-full aspect-[24/10] bg-gray-100 overflow-hidden">
                <Image
                  src={route.imageSrc}
                  alt={route.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority={idx === 0}
                />
              </div>

              {/* Bottom Content Body */}
              <div className="p-6 flex flex-col justify-between grow gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-[#111827]">
                    {route.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                    {route.description}
                  </p>
                </div>

                <Link
                  href={route.href}
                  className="text-xs font-mono font-semibold text-[#111827] group-hover:text-[#0E5A44] transition-colors inline-flex items-center gap-1"
                >
                  {route.linkText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
