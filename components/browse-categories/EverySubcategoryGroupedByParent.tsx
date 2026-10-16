"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, ChevronDown, ChevronUp } from "lucide-react";

export default function EverySubcategoryGroupedByParent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // First item expanded by default

  const categories = [
    {
      title: "Strategy & Consulting",
      subcategories: [
        "Corporate strategy",
        "Operations",
        "Transformation",
        "Market research",
        "PMO",
      ],
    },
    {
      title: "Technology & AI",
      subcategories: [
        "Software",
        "AI/ML",
        "Data",
        "Cloud",
        "Product",
        "Cybersecurity",
      ],
    },
    {
      title: "Finance & Accounting",
      subcategories: [
        "CFO advisory",
        "FP&A",
        "Accounting",
        "Audit support",
        "Transactions",
      ],
    },
    {
      title: "Legal & Compliance",
      subcategories: [
        "Commercial",
        "Corporate",
        "Employment",
        "Privacy",
        "Regulatory",
      ],
    },
    {
      title: "Marketing & Growth",
      subcategories: [
        "Brand",
        "Performance",
        "Research",
        "CRM",
        "Communications",
      ],
    },
    {
      title: "Design & Creative",
      subcategories: [
        "Product design",
        "UX/UI",
        "Brand identity",
        "Content",
        "Production",
      ],
    },
    {
      title: "People & HR",
      subcategories: [
        "HR strategy",
        "Talent",
        "Compensation",
        "L&D",
        "Organizational design",
      ],
    },
    {
      title: "Engineering & Architecture",
      subcategories: [
        "Mechanical",
        "Electrical",
        "Civil",
        "Architecture",
        "Technical consulting",
      ],
    },
  ];

  const toggleCategory = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section
      id="registry"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Header, Search & Image Box */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
            {/* Top Tag */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                FULL CATEGORY REGISTRY
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight leading-[1.08]">
              Every subcategory,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                grouped by parent.
              </span>
            </h1>

            {/* Subtitle Note */}
            <p className="text-[#555555] text-xs sm:text-sm leading-relaxed">
              Search the registry; matching subcategories are highlighted and
              their parents expand.
            </p>

            {/* Search Input Box */}
            <div className="relative w-full my-2">
              <Search className="w-4 h-4 text-[#777777] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search subcategories..."
                className="w-full bg-white border border-[#E6E2D8] rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A6660] shadow-xs"
              />
            </div>

            {/* Image Box */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm mt-2">
              <Image
                src="/images/browse/21.png"
                alt="Full Category Registry Workspace"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Accordion Category Registry */}
          <div className="lg:col-span-7 flex flex-col gap-3 w-full">
            {categories.map((cat, index) => {
              const isExpanded = expandedIndex === index;
              const matchesSearch =
                searchTerm.trim() !== "" &&
                cat.subcategories.some((sub) =>
                  sub.toLowerCase().includes(searchTerm.toLowerCase()),
                );

              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                    isExpanded || matchesSearch
                      ? "border-[#0A6660] shadow-[0_4px_12px_#0000001A]"
                      : "border-[#E6E2D8] hover:border-[#0A6660]/40"
                  }`}
                >
                  {/* Category Row Header Button */}
                  <button
                    onClick={() => toggleCategory(index)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon Placeholder Block */}
                      <div className="w-10 h-10 rounded-xl bg-[#EAE6DD] flex-shrink-0" />
                      <span className="text-sm sm:text-base font-semibold text-[#1A1A1A]">
                        {cat.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] sm:text-xs text-[#777777]">
                        {cat.subcategories.length} subcategories
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#0A6660]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#777777] group-hover:text-[#0A6660]" />
                      )}
                    </div>
                  </button>

                  {/* Expandable Subcategories Pills Tray */}
                  {(isExpanded || matchesSearch) && (
                    <div className="px-6 pb-6 pt-1 border-t border-[#F2EFE9] bg-[#FBF9F5]/50 flex flex-wrap gap-2">
                      {cat.subcategories.map((sub, sIdx) => {
                        const isSubMatch =
                          searchTerm.trim() !== "" &&
                          sub.toLowerCase().includes(searchTerm.toLowerCase());

                        return (
                          <span
                            key={sIdx}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                              isSubMatch
                                ? "bg-[#0A6660] text-white border-[#0A6660]"
                                : "bg-white text-[#555555] border-[#E6E2D8]"
                            }`}
                          >
                            {sub}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
