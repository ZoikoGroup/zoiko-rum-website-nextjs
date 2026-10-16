"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Info } from "lucide-react";

export default function EightDisciplinesInApprovedOrder() {
  const [activeCategory, setActiveCategory] = useState<number>(3); // Default selected card (03)

  const categories = [
    {
      id: "01",
      num: 1,
      image: "/images/browse/12.png",
      title: "Strategy & Consulting",
      description:
        "Strategy, operations, transformation, research and program-oriented professional expertise.",
      tags: [
        "Corporate strategy",
        "Operations",
        "Transformation",
        "Market research",
        "PMO",
      ],
      notice: null,
      linkText: "Explore Strategy & Consulting",
    },
    {
      id: "02",
      num: 2,
      image: "/images/browse/13.png",
      title: "Technology & AI",
      description:
        "Software, AI, data, cloud, product and cybersecurity professional expertise.",
      tags: ["Software", "AI/ML", "Data", "Cloud", "Product", "Cybersecurity"],
      notice: null,
      linkText: "Explore Technology & AI",
    },
    {
      id: "03",
      num: 3,
      image: "/images/browse/14.png",
      title: "Finance & Accounting",
      description:
        "Finance leadership, planning, accounting, audit-support and transaction expertise.",
      tags: [
        "CFO advisory",
        "FP&A",
        "Accounting",
        "Audit support",
        "Transactions",
      ],
      notice: null,
      linkText: "Explore Finance & Accounting",
    },
    {
      id: "04",
      num: 4,
      image: "/images/browse/15.png",
      title: "Legal & Compliance",
      description:
        "Legal and compliance expertise, subject to applicable professional and jurisdictional requirements.",
      tags: ["Commercial", "Corporate", "Employment", "Privacy", "Regulatory"],
      notice:
        "Subject to applicable professional and jurisdictional requirements.",
      linkText: "Explore Legal & Compliance",
    },
    {
      id: "05",
      num: 5,
      image: "/images/browse/16.png",
      title: "Marketing & Growth",
      description:
        "Brand, performance, research, CRM and communications expertise.",
      tags: ["Brand", "Performance", "Research", "CRM", "Communications"],
      notice: null,
      linkText: "Explore Marketing & Growth",
    },
    {
      id: "06",
      num: 6,
      image: "/images/browse/17.png",
      title: "Design & Creative",
      description:
        "Product design, UX/UI, brand, content and production expertise.",
      tags: [
        "Product design",
        "UX/UI",
        "Brand identity",
        "Content",
        "Production",
      ],
      notice: null,
      linkText: "Explore Design & Creative",
    },
    {
      id: "07",
      num: 7,
      image: "/images/browse/18.png",
      title: "People & HR",
      description:
        "People strategy, talent, compensation, learning and organizational-design expertise.",
      tags: [
        "HR strategy",
        "Talent",
        "Compensation",
        "L&D",
        "Organizational design",
      ],
      notice: null,
      linkText: "Explore People & HR",
    },
    {
      id: "08",
      num: 8,
      image: "/images/browse/19.png",
      title: "Engineering & Architecture",
      description:
        "Engineering, architecture and technical consulting expertise, subject to applicable professional and jurisdictional requirements.",
      tags: [
        "Mechanical",
        "Electrical",
        "Civil",
        "Architecture",
        "Technical consulting",
      ],
      notice:
        "Subject to applicable professional and jurisdictional requirements.",
      linkText: "Explore Engineering & Architecture",
    },
  ];

  return (
    <section
      id="categories"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                TOP-LEVEL CATEGORIES
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-xl leading-[1.08]">
              Eight disciplines,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                in approved order.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Select a category to open its detail below. Specialties are
            representative, not a promise of availability in every market.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.num;

            return (
              <div
                key={cat.id}
                onClick={() => setActiveCategory(cat.num)}
                className={`rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden shadow-[0_4px_12px_#0000001A] ${
                  isSelected
                    ? "bg-white border-[#0A6660] ring-2 ring-[#0A6660]/20"
                    : "bg-white border-[#E6E2D8] hover:border-[#0A6660]/50"
                }`}
              >
                <div>
                  {/* Image Header */}
                  <div className="relative aspect-[16/10] w-full bg-neutral-200 border-b border-[#E6E2D8]">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex flex-col gap-3">
                    {/* Number Tag */}
                    <span className="font-mono text-xs font-semibold text-[#0A6660]">
                      {cat.id}
                    </span>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-[#1A1A1A]">
                      {cat.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-[#555555] leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Tags List */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {cat.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-[#F7F5F0] border border-[#E6E2D8] text-[10px] text-[#555555] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Disclaimer Notice if available */}
                    {cat.notice && (
                      <div className="flex items-start gap-1.5 pt-2 text-[10px] text-[#92400E]">
                        <Info className="w-3 h-3 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{cat.notice}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-6 pt-0 mt-4">
                  <a
                    href="#category-detail"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6660] hover:underline"
                  >
                    {cat.linkText}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
