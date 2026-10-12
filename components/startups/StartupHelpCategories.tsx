"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface CategoryCard {
  id: string;
  category: string;
  title: string;
  desc: string;
  image: string;
}

const CATEGORIES = [
  "All",
  "Fundraising & finance",
  "Legal & regulated",
  "Product & technology",
  "Growth & brand",
];

const CARDS: CategoryCard[] = [
  {
    id: "finance",
    category: "Fundraising & finance",
    title: "Finance & Accounting",
    desc: "Bring in professional expertise for finance and accounting needs, from models to reporting.",
    image: "/images/startups/help-fundraising.png",
  },
  {
    id: "legal",
    category: "Legal & regulated",
    title: "Legal & Compliance",
    desc: "Find legal and compliance professionals where the marketplace and your jurisdiction support it.",
    image: "/images/startups/help-legal.png",
  },
  {
    id: "tech",
    category: "Product & technology",
    title: "Technology & AI",
    desc: "Access technology, engineering or AI-related professional expertise for a defined outcome.",
    image: "/images/startups/help-product.png",
  },
  {
    id: "strategy",
    category: "Growth & brand",
    title: "Strategy & Consulting",
    desc: "Engage advisory and consulting expertise for a defined business outcome, with clear scope.",
    image: "/images/startups/help-growth.png",
  },
  {
    id: "marketing",
    category: "Growth & brand",
    title: "Marketing & Creative",
    desc: "Find professional marketing and creative services, with deliverables and portfolio evidence where available.",
    image: "/images/startups/help-operations.png",
  },
  {
    id: "other",
    category: "All",
    title: "Other professional services",
    desc: "The live marketplace taxonomy extends beyond these featured categories as supply grows.",
    image: "/images/startups/help-talent.png",
  },
];

export default function StartupHelpCategories() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCards =
    selectedCategory === "All"
      ? CARDS
      : CARDS.filter((card) => card.category === selectedCategory || card.category === "All");

  return (
    <section id="categories" className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-5 h-[2px] bg-[#0B6657]" />
          <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
            What startups can get help with
          </span>
        </div>

        {/* Header Row: Title & Subtitle + Action Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.15] mb-4">
              Expertise for the work you shouldn’t solve alone.
            </h2>
            <p className="text-[#56636B] text-base md:text-lg leading-relaxed">
              Get help for the professional-services needs your startup cannot or should not solve alone. Browse live expertise across supported categories and markets.
            </p>
          </div>

          <a
            href="#categories"
            className="self-start lg:self-end inline-flex items-center justify-center px-6 py-3 rounded-full border border-gray-300 text-[#10212B] hover:bg-white bg-white/70 shadow-xs text-sm font-semibold transition-all whitespace-nowrap group"
          >
            <span>Browse all categories</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap cursor-pointer shadow-xs ${
                  isActive
                    ? "bg-[#10212B] text-white font-semibold"
                    : "bg-white text-[#10212B] hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map((card) => (
            <div
              key={card.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-200/90 hover:border-[#0B6657]/40 transition-all duration-300 hover:-translate-y-1 shadow-xs hover:shadow-lg"
            >
              {/* Card Image */}
              <div className="relative w-full h-[150px] overflow-hidden bg-gray-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-lg font-bold text-[#10212B] mb-2 leading-snug group-hover:text-[#0B6657] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-[#56636B] leading-relaxed font-normal">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
