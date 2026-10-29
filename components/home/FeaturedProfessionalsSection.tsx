"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";

const roleTabs = [
  { id: "all", label: "Recommended" },
  { id: "Finance", label: "Finance" },
  { id: "Technology", label: "Technology" },
  { id: "Legal", label: "Legal" },
  { id: "Strategy", label: "Strategy" },
  { id: "Marketing", label: "Marketing" },
];

const professionals = [
  {
    id: "sarah-johnson",
    initials: "SJ",
    name: "Sarah Johnson, CPA",
    role: "Fractional CFO",
    category: "Finance",
    location: "New York, US · Remote",
    image: "/images/home/Gradient (8).png",
    type: "Professional",
    badges: ["Identity verified", "CPA validated"],
    tags: ["FP&A", "Controls", "M&A", "+2"],
    status: "Available now",
    statusDot: "bg-[#10D096]",
  },
  {
    id: "amir-patel",
    initials: "AP",
    name: "Amir Patel",
    role: "AI & Data Architect",
    category: "Technology",
    location: "London, UK · Remote",
    image: "/images/home/Gradient (9).png",
    type: "Professional",
    badges: ["Identity verified", "AWS certification"],
    tags: ["GenAI", "Data", "Cloud", "+3"],
    status: "From November 2026",
    statusDot: "bg-[#F59E0B]",
  },
  {
    id: "daniel-okafor",
    initials: "DO",
    name: "Daniel Okafor",
    role: "Commercial & Privacy Counsel",
    category: "Legal",
    location: "Lagos, NG · Remote",
    image: "/images/home/Gradient (10).png",
    type: "Professional",
    badges: ["Identity verified", "Bar admission validated"],
    tags: ["Contracts", "Data privacy", "SaaS", "+2"],
    status: "Available now",
    statusDot: "bg-[#10D096]",
  },
  {
    id: "maya-chen",
    initials: "MC",
    name: "Maya Chen",
    role: "Brand Strategy Lead",
    category: "Strategy",
    location: "Singapore · Remote",
    image: "/images/home/Gradient (11).png",
    type: "Professional",
    badges: ["Identity verified"],
    tags: ["Positioning", "Research", "Naming", "+1"],
    status: "By request",
    statusDot: "bg-gray-400",
  },
];

export default function FeaturedProfessionalsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = professionals.filter((p) => {
    if (activeTab === "all") return true;
    return p.category.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-28 border-b border-gray-200/70">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-gray-100">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0B6E69]">
                Featured professionals and firms
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
              Meet professionals ready for serious work.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed font-normal max-w-2xl">
              Every card shows what has been verified — not a composite score.
            </p>
          </div>

          <SweepLink
            href="/find-professionals"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:border-gray-900"
            fillClassName="bg-[#0B1520]"
            hoverTextClassName="group-hover/sweep:text-white"
          >
            <span>Browse professionals</span>
            <span aria-hidden className="transition-transform duration-300 group-hover/sweep:translate-x-1">→</span>
          </SweepLink>
        </div>

        {/* Filter Tabs matching Figma */}
        <div className="mt-8 flex gap-6 overflow-x-auto pb-3 border-b border-gray-200 scrollbar-none">
          {roleTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 pb-2 text-sm font-semibold transition-all duration-200 ${
                  isActive ? "text-[#0A1A24]" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#0B6E69]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 4 Profile Cards Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((pro, idx) => (
              <motion.div
                key={pro.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  {/* Card Thumbnail Image */}
                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-gray-100">
                    <Image
                      src={pro.image}
                      alt={pro.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Header Row: Initials Avatar + Name + Sample badge */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 font-bold text-[#0B6E69] text-base border border-cyan-100">
                        {pro.initials}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500">{pro.type}</p>
                        <h3 className="text-base font-bold text-gray-950 font-['Schibsted_Grotesk'] leading-tight">
                          {pro.name}
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-full border border-gray-200 px-2.5 py-0.5 text-[11px] font-medium text-gray-500">
                      Sample
                    </span>
                  </div>

                  {/* Role & Location */}
                  <div className="mt-4 pb-3 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-900">{pro.role}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                      <svg className="h-3.5 w-3.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 116 0z" />
                      </svg>
                      <span>{pro.location}</span>
                    </p>
                  </div>

                  {/* Badges */}
                  <div className="mt-3 flex flex-col gap-1.5">
                    {pro.badges.map((badge, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-1 py-1 text-[11px] font-semibold text-[#0B6E69] border border-cyan-100"
                      >
                        <svg className="h-3 w-3 text-[#0B6E69]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {pro.tags.map((t, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-gray-50 px-2.5 py-1 text-xs font-normal text-gray-700 border border-gray-200/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Availability */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-sm ${pro.statusDot}`} />
                    <span className="text-xs font-semibold text-gray-900">{pro.status}</span>
                  </div>
                </div>

                {/* Footer Row: Contact for quote + Lucide Bookmark Icon + View Profile matching Figma */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                  <span className="text-xs text-gray-500 leading-tight">
                    Contact for<br />quote
                  </span>

                  <div className="flex items-center gap-2">
                    {/* Lucide Bookmark Save Icon Button */}
                    <button
                      type="button"
                      aria-label="Save professional profile"
                      className="flex h-10 w-9 sm:h-11 sm:w-9 items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-400 active:scale-95 transition-all text-[#0E2938] shrink-0"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        aria-hidden
                      >
                        <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                      </svg>
                    </button>

                    {/* View Profile Button */}
                    <SweepLink
                      href={`/profile/${pro.id}`}
                      className="flex items-center justify-center gap-1.5 rounded-full bg-[#0A1A24] px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300"
                      fillClassName="bg-[#10D096]"
                      hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
                    >
                      <span>View Profile</span>
                    </SweepLink>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Disclaimer note */}
        <div className="mt-8 flex items-start gap-2.5 text-xs text-gray-500">
          <svg className="h-4 w-4 shrink-0 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="leading-relaxed">
            Profiles shown are sample data for design review. In production this module draws only from live, consented marketplace inventory, ranked editorially unless personalization has been consented to.
          </p>
        </div>
      </Container>
    </section>
  );
}
