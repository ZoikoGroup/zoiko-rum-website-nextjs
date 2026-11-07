"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface PolicyCard {
  title: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  href: string;
}

const policies: PolicyCard[] = [
  {
    title: "Privacy Policy",
    description: "How personal data is handled.",
    desktopImage: "/images/Terms-of-Service/tos13.png",
    mobileImage: "/images/Terms-of-Service/tos31.png",
    href: "/privacy-policy",
  },
  {
    title: "Cookie Policy",
    description: "Cookies and tracking choices.",
    desktopImage: "/images/Terms-of-Service/tos14.png",
    mobileImage: "/images/Terms-of-Service/tos32.png",
    href: "/cookie-policy",
  },
  {
    title: "Accessibility",
    description: "Our accessibility commitment.",
    desktopImage: "/images/Terms-of-Service/tos15.png",
    mobileImage: "/images/Terms-of-Service/tos33.png",
    href: "/accessibility",
  },
  {
    title: "Legal & Regulatory Notices",
    description: "Entity and regulatory disclosures.",
    desktopImage: "/images/Terms-of-Service/tos16.png",
    mobileImage: "/images/Terms-of-Service/tos34.png",
    href: "/legal-regulatory-notices",
  },
  {
    title: "Professional Disclaimer",
    description: "The professional-services boundary.",
    desktopImage: "/images/Terms-of-Service/tos17.png",
    mobileImage: "/images/Terms-of-Service/tos35.png",
    href: "/professional-disclaimer",
  },
];

export default function TermsSection11Related() {
  return (
    <div id="section-11" className="flex flex-col gap-5 sm:gap-6 pt-8 sm:pt-10 border-t border-gray-200/80">
      {/* Desktop Banner: tos12.png (hidden on mobile, visible on desktop) */}
      <div className="hidden lg:flex relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[962/150] min-h-[140px] items-center">
        <Image
          src="/images/Terms-of-Service/tos12.png"
          alt="Part 11 Related legal policies banner background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex flex-col justify-center px-6 sm:px-10">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-1">
            PART 11
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Related legal policies
          </h2>
        </div>
      </div>

      {/* Mobile Banner: tos30.png (visible on mobile only, hidden on desktop) */}
      <div className="flex lg:hidden relative w-full rounded-2xl overflow-hidden shadow-sm aspect-[350/150] min-h-[120px] items-center">
        <Image
          src="/images/Terms-of-Service/tos30.png"
          alt="Part 11 Related legal policies banner mobile"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 flex flex-col justify-center px-5 py-4">
          <span className="text-[9px] font-bold text-[#63D6A6] uppercase tracking-wider font-mono mb-0.5">
            PART 11
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
            Related legal policies
          </h2>
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed">
        The rest of ZoikoRum&apos;s legal ecosystem — each one authoritative for its own subject.
      </p>

      {/* Cards: 2 cols on mobile, 5 cols on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {policies.map((item, idx) => (
          <Link
            key={idx}
            href={item.href}
            className={`group bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-md hover:border-gray-300 transition-all flex flex-col ${
              idx === policies.length - 1 ? "col-span-1" : ""
            }`}
          >
            {/* Desktop Image: tos13-tos17 */}
            <div className="hidden lg:block relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
              <Image
                src={item.desktopImage}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Mobile Image: tos31-tos35 */}
            <div className="block lg:hidden relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
              <Image
                src={item.mobileImage}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Card Content */}
            <div className="p-3 sm:p-4 flex flex-col justify-between flex-1">
              <div>
                <h3 className="text-xs sm:text-[13px] font-bold text-[#0D1C27] mb-1 group-hover:text-[#0B6657] transition-colors leading-tight">
                  {item.title}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-[#7A8B99] leading-snug">
                  {item.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
