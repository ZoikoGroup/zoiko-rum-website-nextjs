"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";

const filterTabs = [
  { id: "all", label: "All" },
  { id: "business", label: "Business & advisory" },
  { id: "finance-legal", label: "Finance, legal & people" },
  { id: "technology", label: "Technology & engineering" },
  { id: "creative", label: "Creative & growth" },
];

const categories = [
  {
    id: "strategy",
    name: "Strategy & Consulting",
    group: "business",
    image: "/images/home/Gradient.png",
    description:
      "Corporate strategy, operations, transformation, market research, PMO",
    href: "/consulting",
  },
  {
    id: "tech-ai",
    name: "Technology & AI",
    group: "technology",
    image: "/images/home/Gradient (1).png",
    description: "Software, AI/ML, data, cloud, product, cybersecurity",
    href: "/technology",
  },
  {
    id: "finance",
    name: "Finance & Accounting",
    group: "finance-legal",
    image: "/images/home/Gradient (2).png",
    description: "CFO advisory, FP&A, accounting, audit support, transactions",
    href: "/finance-accounting",
  },
  {
    id: "legal",
    name: "Legal & Compliance",
    group: "finance-legal",
    image: "/images/home/Gradient (3).png",
    description: "Commercial, corporate, employment, privacy, regulatory",
    href: "/legal-compliance",
  },
  {
    id: "marketing",
    name: "Marketing & Growth",
    group: "creative",
    image: "/images/home/Gradient (4).png",
    description: "Brand, performance, research, CRM, communications",
    href: "/solutions/marketing",
  },
  {
    id: "design",
    name: "Design & Creative",
    group: "creative",
    image: "/images/home/Gradient (5).png",
    description: "Product design, UX/UI, brand identity, content, production",
    href: "/design-creative",
  },
  {
    id: "hr",
    name: "People & HR",
    group: "finance-legal",
    image: "/images/home/Gradient (6).png",
    description:
      "HR strategy, talent, compensation, L&D, organizational design",
    href: "/people-hr",
  },
  {
    id: "engineering",
    name: "Engineering & Architecture",
    group: "technology",
    image: "/images/home/Gradient (7).png",
    description:
      "Mechanical, electrical, civil, architecture, technical consulting",
    href: "/technology",
  },
];

export default function CategoriesSection() {
  const [activeTab, setActiveTab] = useState("all");
  const [filterSearch, setFilterSearch] = useState("");

  const filteredCategories = categories.filter((cat) => {
    const matchesTab = activeTab === "all" || cat.group === activeTab;
    const matchesSearch =
      cat.name.toLowerCase().includes(filterSearch.toLowerCase()) ||
      cat.description.toLowerCase().includes(filterSearch.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section className="relative bg-[#F4F6F8] pt-20 pb-24 border-b border-gray-200/80">
      <Container>
        {/* Header matching Figma screenshot media_1790845285447.png */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="max-w-[720px]">
            {/* Eyebrow: Cyan dash + text */}
            <div className="inline-flex items-center gap-2.5 mb-4">
              <div className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
              <span className="text-base font-semibold text-[#0B6E69] font-['Schibsted_Grotesk'] leading-6">
                Explore professional services
              </span>
            </div>

            {/* H2 Title */}
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0E2938] font-['Schibsted_Grotesk'] leading-[53px] tracking-tight">
              Expertise for the work that matters.
            </h2>

            {/* Subtitle */}
            <p className="mt-3 text-lg sm:text-xl font-normal text-[#475569] font-['Schibsted_Grotesk'] leading-8 max-w-[640px]">
              Browse by outcome and discipline, or search within the categories
              below.
            </p>
          </div>

          {/* View all services Pill Button matching Figma */}
          <div className="shrink-0 mb-1">
            <SweepLink
              href="/browse-services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-base font-semibold text-[#0E2938] font-['Schibsted_Grotesk'] leading-6 shadow-sm transition-all duration-300 hover:border-gray-900"
              fillClassName="bg-[#0E2938]"
              hoverTextClassName="group-hover/sweep:text-white"
            >
              <span>View all services</span>
            </SweepLink>
          </div>
        </div>

        {/* Filter Bar with 44px item spacing matching Figma */}
        <div className="mt-11 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Horizontal Tabs Pills matching Figma */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none flex-wrap">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  type="button"
                  className={`shrink-0 min-h-11 rounded-full px-4 py-2.5 text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all duration-200 ${
                    isActive
                      ? "bg-[#0E2938] text-white shadow-sm ring-1 ring-[#0E2938]"
                      : "bg-white text-[#1E293B] border border-[#E2E8F0] hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search Filter Pill matching Figma (min-w-72 min-h-12 rounded-[999px] outline outline-1 outline-color-grey-79) */}
          <div className="relative w-full lg:w-80">
            <div className="flex min-h-12 w-full items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 shadow-sm focus-within:border-[#0B6E69] focus-within:ring-1 focus-within:ring-[#0B6E69] transition-all">
              <svg
                className="h-5 w-5 text-[#0E2938] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={filterSearch}
                onChange={(e) => setFilterSearch(e.target.value)}
                placeholder="Filter, e.g. privacy, FP&A, UX"
                className="w-full bg-transparent text-base font-normal text-[#1E293B] placeholder:text-[#64748B] font-['Schibsted_Grotesk'] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 8 Category Cards with 44px item spacing matching Figma */}
        <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={cat.href}
                  className="group flex flex-col h-full rounded-3xl border border-[#E2E8F0] bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Top Image Banner: 176px (h-44) matching Figma */}
                  <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Card Content matching Figma px-5 pt-4 pb-5 */}
                  <div className="flex flex-col flex-1 px-5 pt-4 pb-5 justify-between gap-2">
                    <div>
                      {/* Title & Arrow */}
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-[#0E2938] font-['Schibsted_Grotesk'] leading-8 group-hover:text-[#0B6E69] transition-colors">
                          {cat.name}
                        </h3>
                        <svg
                          className="h-5 w-5 text-[#64748B] group-hover:text-[#0B6E69] transition-colors shrink-0 group-hover:translate-x-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </div>

                      {/* Description */}
                      <p className="mt-2 text-sm font-normal text-[#475569] font-['Schibsted_Grotesk'] leading-5">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search Result Fallback */}
        {filteredCategories.length === 0 && (
          <div className="mt-12 text-center py-12 rounded-3xl bg-white border border-gray-200">
            <p className="text-gray-500 text-base font-['Schibsted_Grotesk']">
              No services matched &ldquo;{filterSearch}&rdquo;.
            </p>
            <button
              onClick={() => {
                setActiveTab("all");
                setFilterSearch("");
              }}
              className="mt-3 text-sm font-semibold text-[#0B6E69] hover:underline font-['Schibsted_Grotesk']"
            >
              Reset filters
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
