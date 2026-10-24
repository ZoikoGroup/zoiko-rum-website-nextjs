"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface AdjacentRoute {
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const ADJACENT_ROUTES: AdjacentRoute[] = [
  {
    title: "Report a Concern",
    description: "Safety, abuse, impersonation or marketplace integrity.",
    linkText: "Report a Concern →",
    href: "#report-concern",
    imageSrc: "/images/dis/19.png",
    imageAlt:
      "Team members filing a report concerning safety and marketplace integrity",
  },
  {
    title: "Payment Support",
    description: "Technical payment issues and suspicious payments.",
    linkText: "Payment Support →",
    href: "#payment-support",
    imageSrc: "/images/dis/21.png",
    imageAlt: "User managing payment support options on laptop",
  },
  {
    title: "Reviews & Reputation",
    description: "Review-only moderation issues.",
    linkText: "Reviews & Reputation →",
    href: "#reviews-reputation",
    imageSrc: "/images/dis/22.png",
    imageAlt: "Colleagues in office discussing review moderation",
  },
  {
    title: "Refunds",
    description: "Cancellation or refund questions without contested facts.",
    linkText: "Refund & Cancellation →",
    href: "#refund-cancellation",
    imageSrc: "/images/dis/23.png",
    imageAlt: "Financial transaction and refund processing details",
  },
] as const;

export default function AdjacentRoutesSection() {
  return (
    <section
      id="adjacent-routes"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              ADJACENT ROUTES
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Not a dispute? <br />
            <span className="text-[#0E5A44]">Here&apos;s the right path.</span>
          </h2>
        </div>

        {/* 4 Adjacent Route Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {ADJACENT_ROUTES.map((route, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between group"
            >
              {/* Top Image Box */}
              <div className="relative w-full aspect-[22/10] bg-gray-100 overflow-hidden">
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
