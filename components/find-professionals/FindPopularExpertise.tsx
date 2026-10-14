"use client";

import React from "react";
import Image from "next/image";

const CATEGORIES = [
  {
    title: "Strategy & Consulting",
    tags: "Corporate strategy · Operations · Transformation · Market research · PMO",
    image: "/images/find/2.png",
  },
  {
    title: "Technology & AI",
    tags: "Software · AI/ML · Data · Cloud · Product · Cybersecurity",
    image: "/images/find/3.png",
  },
  {
    title: "Finance & Accounting",
    tags: "CFO advisory · FP&A · Accounting · Audit support · Transactions",
    image: "/images/find/4.png",
  },
  {
    title: "Legal & Compliance",
    tags: "Commercial · Corporate · Employment · Privacy · Regulatory",
    image: "/images/find/5.png",
  },
  {
    title: "Marketing & Growth",
    tags: "Brand · Performance · Research · CRM · Communications",
    image: "/images/find/6.png",
  },
  {
    title: "Design & Creative",
    tags: "Product design · UX/UI · Brand identity · Content · Production",
    image: "/images/find/7.png",
  },
  {
    title: "People & HR",
    tags: "HR strategy · Talent · Compensation · L&D · Organizational design",
    image: "/images/find/8.png",
  },
  {
    title: "Engineering & Architecture",
    tags: "Mechanical · Electrical · Civil · Architecture · Technical consulting",
    image: "/images/find/9.png",
  },
] as const;

export default function FindPopularExpertise() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Popular expertise
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Start from a category.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Browse by discipline. Category pages show live inventory only.
          </p>
        </div>

        {/* 4x2 Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[16px] overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col cursor-pointer group"
            >
              {/* Card Banner Image */}
              <div className="relative w-full aspect-[20/9] overflow-hidden bg-gray-100">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover"
                  sizes="(max-w-7xl) 100vw, (max-w-1024px) 50vw, 25vw"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col items-start text-left justify-between flex-grow">
                <div>
                  <h3 className="text-lg font-bold text-[#0E2430] mb-2 group-hover:text-[#0B6657] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {cat.tags}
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
