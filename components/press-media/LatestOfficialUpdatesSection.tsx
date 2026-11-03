"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PublicationUpdate {
  id: string;
  category: string;
  statusBadge: "CURRENT" | "UPDATED";
  title: string;
  summary: string;
  dates: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const PUBLICATION_UPDATES: PublicationUpdate[] = [
  {
    id: "1",
    category: "ANNOUNCEMENT",
    statusBadge: "CURRENT",
    title: "[Approved publication title]",
    summary: "[Approved summary from the publication record.]",
    dates: "Published [date] · Updated [date]",
    imageSrc: "/images/press/6.png",
    imageAlt: "Spokespersons discussing official media announcement",
    href: "#publication-1",
  },
  {
    id: "2",
    category: "STATEMENT",
    statusBadge: "CURRENT",
    title: "[Approved publication title]",
    summary: "[Approved summary from the publication record.]",
    dates: "Published [date] · Updated [date]",
    imageSrc: "/images/press/7.png",
    imageAlt: "Executive reviewing official statement on laptop",
    href: "#publication-2",
  },
  {
    id: "3",
    category: "PRESS RELEASE",
    statusBadge: "UPDATED",
    title: "[Approved publication title]",
    summary: "[Approved summary from the publication record.]",
    dates: "Published [date] · Updated [date]",
    imageSrc: "/images/press/8.png",
    imageAlt: "Communications manager preparing press release update",
    href: "#publication-3",
  },
];

export default function LatestOfficialUpdatesSection() {
  const [activeTab, setActiveTab] = useState<"published" | "no-updates">("published");

  return (
    <section
      id="latest-official-updates"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                LATEST OFFICIAL UPDATES
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Approved announcements <br />
              <span className="text-[#0E5A44]">— and nothing else.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed lg:text-right">
              Items come only from the publication registry; titles below are placeholders. Preview both states:
            </p>

            {/* Toggle State Pills */}
            <div className="inline-flex items-center p-1 rounded-xl bg-[#F6F4EF] border border-black/10">
              <button
                type="button"
                onClick={() => setActiveTab("published")}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "published"
                    ? "bg-white text-[#111827] shadow-2xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Updates published
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("no-updates")}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "no-updates"
                    ? "bg-white text-[#111827] shadow-2xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                No public updates
              </button>
            </div>
          </div>
        </div>

        {/* Updates Grid */}
        {activeTab === "published" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PUBLICATION_UPDATES.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between group"
              >
                {/* Top Image Container */}
                <div className="relative w-full aspect-[16/10] bg-gray-900 overflow-hidden">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>

                {/* Card Content Area */}
                <div className="p-6 flex flex-col justify-between gap-6 grow">
                  <div className="flex flex-col gap-3">
                    
                    {/* Category Header Row & Status Badge */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase">
                        {item.category}
                      </span>

                      {item.statusBadge === "CURRENT" ? (
                        <span className="bg-[#E1EDE8] border border-[#0E5A44]/15 text-[#0E5A44] text-[9.5px] font-mono font-bold px-2.5 py-0.5 rounded-full">
                          CURRENT
                        </span>
                      ) : (
                        <span className="bg-[#FEF3C7] border border-amber-300 text-[#92400E] text-[9.5px] font-mono font-bold px-2.5 py-0.5 rounded-full">
                          UPDATED
                        </span>
                      )}
                    </div>

                    {/* Publication Title & Summary */}
                    <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug group-hover:text-[#0E5A44] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
                      {item.summary}
                    </p>

                    <p className="text-[11px] font-mono text-gray-400">
                      {item.dates}
                    </p>
                  </div>

                  {/* Read Official Publication Link */}
                  <div className="pt-2">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0E5A44] group-hover:text-[#0A4333] transition-colors"
                    >
                      <span>Read the official publication</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[28px] border border-black/10 p-12 text-center text-xs sm:text-sm text-gray-500 font-mono shadow-xs">
            There are currently no public announcements or press updates active in the publication registry.
          </div>
        )}

        {/* Bottom Corrections Control Box (Warm Amber Container) */}
        <div className="bg-[#FEF3C7]/80 rounded-[24px] p-6 sm:p-7 border border-amber-200/90 text-xs sm:text-[12.5px] text-[#92400E] leading-relaxed font-normal">
          <strong>Corrections</strong> &middot; Material corrections or supersession are shown on the affected official publication — never silently rewritten. Third-party coverage is never presented as an official statement.
        </div>

      </div>
    </section>
  );
}