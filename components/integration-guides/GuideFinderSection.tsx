"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";

interface GuideIntentFilter {
  id: string;
  label: string;
}

interface GuideCard {
  tag: string;
  tagId: string;
  status: "Current" | "Preview" | "Superseded";
  title: string;
  purpose: string;
  appliesTo: string;
  reviewedDate: string;
  imageSrc: string;
  imageAlt: string;
  isFeatured?: boolean;
}

const INTENT_FILTERS: GuideIntentFilter[] = [
  { id: "all", label: "All intents" },
  { id: "sync_records", label: "Sync records" },
  { id: "react_to_events", label: "React to events" },
  { id: "embed_workflow", label: "Embed in a workflow" },
  { id: "report_export", label: "Report & export" },
];

const GUIDES_DATA: GuideCard[] = [
  {
    tag: "SYNC RECORDS",
    tagId: "sync_records",
    status: "Current",
    title: "[Guide title] 1",
    purpose: "[Approved purpose — what the pattern achieves.]",
    appliesTo: "Applies to · [source]",
    reviewedDate: "Reviewed · [date]",
    imageSrc: "/images/int/4.png",
    imageAlt:
      "Team collaborating in front of screens on record syncing pattern",
    isFeatured: true,
  },
  {
    tag: "REACT TO EVENTS",
    tagId: "react_to_events",
    status: "Current",
    title: "[Guide title] 2",
    purpose: "[Approved purpose — event-driven pattern.]",
    appliesTo: "Applies to · [source]",
    reviewedDate: "Reviewed · [date]",
    imageSrc: "/images/int/5.png",
    imageAlt: "Developers analyzing real-time event triggers",
  },
  {
    tag: "EMBED IN A WORKFLOW",
    tagId: "embed_workflow",
    status: "Preview",
    title: "[Guide title] 3",
    purpose: "[Approved purpose — human-in-the-loop pattern.]",
    appliesTo: "Applies to · [source]",
    reviewedDate: "Reviewed · [date]",
    imageSrc: "/images/int/6.png",
    imageAlt: "Engineers mapping workflow integration points",
  },
  {
    tag: "REPORT & EXPORT",
    tagId: "report_export",
    status: "Current",
    title: "[Guide title] 4",
    purpose: "[Approved purpose — permissioned reporting.]",
    appliesTo: "Applies to · [source]",
    reviewedDate: "Reviewed · [date]",
    imageSrc: "/images/int/7.png",
    imageAlt: "Reviewing data reports and analytics exports",
  },
  {
    tag: "SYNC RECORDS",
    tagId: "sync_records",
    status: "Superseded",
    title: "[Guide title] 5",
    purpose: "[Approved purpose — superseded pattern.]",
    appliesTo: "Applies to · [source]",
    reviewedDate: "Reviewed · [date]",
    imageSrc: "/images/int/8.png",
    imageAlt: "Team discussing legacy record sync architecture",
  },
  {
    tag: "REACT TO EVENTS",
    tagId: "react_to_events",
    status: "Current",
    title: "[Guide title] 6",
    purpose: "[Approved purpose — event pattern.]",
    appliesTo: "Applies to · [source]",
    reviewedDate: "Reviewed · [date]",
    imageSrc: "/images/int/9.png",
    imageAlt: "Engineers collaborating on event handler guides",
  },
];

export default function GuideFinderSection() {
  const [selectedIntent, setSelectedIntent] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGuides = GUIDES_DATA.filter((guide) => {
    const matchesIntent =
      selectedIntent === "all" || guide.tagId === selectedIntent;
    const matchesSearch =
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesIntent && matchesSearch;
  });

  return (
    <section
      id="guide-finder"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                GUIDE FINDER
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Find the approved <br />
              <span className="text-[#0E5A44]">guide for your intent.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Find the approved guide that matches your implementation intent and
            source-defined applicability. Guides come from the Guide
            Registry — titles below are placeholders.
          </p>
        </div>

        {/* Master Finder Card Box */}
        <div className="rounded-[32px] border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-8">
          {/* Search Bar & Filter Pills Container */}
          <div className="flex flex-col gap-4 bg-[#F6F4EF] rounded-t-[32px] p-6 sm:p-8">
            {/* Search Bar */}
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patterns, prerequisites or use cases"
                className="w-full bg-white rounded-2xl pl-11 pr-4 py-3.5 text-xs sm:text-sm text-[#111827] placeholder:text-gray-400 border border-black/10 focus:outline-hidden focus:border-[#0E5A44]"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {INTENT_FILTERS.map((filter) => {
                const isActive = selectedIntent === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedIntent(filter.id)}
                    className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0F151B] text-white shadow-xs"
                        : "bg-white text-[#4B5563] border border-black/10 hover:border-black/20 hover:text-[#111827]"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guides 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {filteredGuides.map((guide, idx) => {
              const isFeatured = guide.isFeatured;

              return (
                <div
                  key={idx}
                  className={`bg-white rounded-[24px] overflow-hidden border flex flex-col justify-between transition-all ${
                    isFeatured
                      ? "border-[#0E5A44] ring-1 ring-[#0E5A44] shadow-[0_4px_16px_#0E5A441A]"
                      : "border-black/10 shadow-[0_4px_12px_#0000001A] hover:border-black/20"
                  }`}
                >
                  {/* 100% Image Box Header */}
                  <div className="relative w-full aspect-[16/9] bg-gray-100">
                    <Image
                      src={guide.imageSrc}
                      alt={guide.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col justify-between gap-6 grow">
                    {/* Top Tag & Status Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-[#6B7280] tracking-wider uppercase">
                        {guide.tag}
                      </span>

                      <span
                        className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border ${
                          guide.status === "Current"
                            ? "bg-[#E1EDE8] text-[#0E5A44] border-black/5"
                            : guide.status === "Preview"
                              ? "bg-[#FEF3C7] text-[#92400E] border-amber-200"
                              : "bg-gray-100 text-[#6B7280] border-black/10"
                        }`}
                      >
                        {guide.status}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="flex flex-col gap-2">
                      <h3 className="text-base font-bold text-[#111827]">
                        {guide.title}
                      </h3>
                      <p className="text-xs text-[#4B5563] font-normal leading-relaxed">
                        {guide.purpose}
                      </p>
                    </div>

                    {/* Bottom Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-black/5">
                      <span className="text-[10px] font-mono font-medium text-[#4B5563] bg-gray-100 border border-black/5 px-2.5 py-1 rounded-md">
                        {guide.appliesTo}
                      </span>
                      <span className="text-[10px] font-mono font-medium text-[#4B5563] bg-gray-100 border border-black/5 px-2.5 py-1 rounded-md">
                        {guide.reviewedDate}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
