"use client";

import React from "react";
import Image from "next/image";

interface CategoryCard {
  desktopImage: string;
  mobileImage: string;
  badge: "Required" | "Selectable";
  purpose: string;
  technologiesCount: string;
  preference: string;
}

const categories: CategoryCard[] = [
  {
    desktopImage: "/images/Cookie-Policy/cp3.png",
    mobileImage: "/images/Cookie-Policy/cp19.png",
    badge: "Required",
    purpose: "[Approved plain-language purpose — e.g. security and session operation.]",
    technologiesCount: "Technologies: [n]",
    preference: "Current preference: from consent service",
  },
  {
    desktopImage: "/images/Cookie-Policy/cp4.png",
    mobileImage: "/images/Cookie-Policy/cp20.png",
    badge: "Selectable",
    purpose: "[Approved plain-language purpose.]",
    technologiesCount: "Technologies: [n]",
    preference: "Current preference: from consent service",
  },
  {
    desktopImage: "/images/Cookie-Policy/cp5.png",
    mobileImage: "/images/Cookie-Policy/cp21.png",
    badge: "Selectable",
    purpose: "[Approved plain-language purpose.]",
    technologiesCount: "Technologies: [n]",
    preference: "Current preference: from consent service",
  },
];

export default function CookieCategories() {
  return (
    <section id="categories" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — CATEGORIES &amp; YOUR CHOICES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            What each category is for —{" "}
            <span className="text-[#0B6657]">and whether you can choose.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mt-2">
            Category names, purposes and control states come from the registry. Your current preference always comes from the consent service.
          </p>
        </div>

        {/* 3 Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Image banner */}
              <div className="relative w-full aspect-[416/160] overflow-hidden bg-gray-100">
                <Image
                  src={cat.desktopImage}
                  alt="Category visual illustration"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-end mb-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        cat.badge === "Required"
                          ? "bg-gray-100 text-gray-700 border border-gray-200"
                          : "bg-[#EAF5EE] text-[#0B6657] border border-[#BCE8D3]"
                      }`}
                    >
                      {cat.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed mb-6">
                    {cat.purpose}
                  </p>
                </div>

                {/* Footer metadata & button */}
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#8A9BA8] pb-3 border-b border-gray-100 font-mono mb-4">
                    <span>{cat.technologiesCount}</span>
                    <span>{cat.preference}</span>
                  </div>

                  <a
                    href="#inventory"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-[#0D1C27] hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-xs"
                  >
                    Filter inventory
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — CATEGORIES &amp; YOUR CHOICES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            What each category is for —{" "}
            <span className="text-[#0B6657]">and whether you can choose.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed mt-1">
            Category names, purposes and control states come from the registry. Your current preference always comes from the consent service.
          </p>
        </div>

        {/* 3 Mobile Cards Stacked */}
        <div className="flex flex-col gap-5">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-xs flex flex-col justify-between"
            >
              {/* Image banner */}
              <div className="relative w-full aspect-[350/160] overflow-hidden bg-gray-100">
                <Image
                  src={cat.mobileImage}
                  alt="Category visual illustration"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-end mb-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                        cat.badge === "Required"
                          ? "bg-gray-100 text-gray-700 border border-gray-200"
                          : "bg-[#EAF5EE] text-[#0B6657] border border-[#BCE8D3]"
                      }`}
                    >
                      {cat.badge}
                    </span>
                  </div>

                  <p className="text-xs text-[#5A6A78] leading-relaxed mb-4">
                    {cat.purpose}
                  </p>
                </div>

                {/* Footer metadata & button */}
                <div>
                  <div className="flex items-center justify-between text-[10px] text-[#8A9BA8] pb-3 border-b border-gray-100 font-mono mb-3">
                    <span>{cat.technologiesCount}</span>
                    <span className="text-right truncate ml-2">{cat.preference}</span>
                  </div>

                  <a
                    href="#inventory"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white border border-gray-300 text-xs font-semibold text-[#0D1C27] hover:bg-gray-50 transition-colors shadow-2xs"
                  >
                    Filter inventory
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
