"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface ProfessionalCard {
  id: string;
  name: string;
  type: string;
  tags: string[];
  evidenceTitle: string;
  evidenceSub: string;
  imageSrc: string;
  imageAlt: string;
  profileHref: string;
}

const CARDS: ProfessionalCard[] = [
  {
    id: "prof-a",
    name: "Example professional A",
    type: "Individual · [market]",
    tags: ["FP&A", "CFO advisory"],
    evidenceTitle: "Credential checked · [exact credential]",
    evidenceSub: "Scope: [jurisdiction] · current until [date]",
    imageSrc: "/images/tech/8.png",
    imageAlt: "Team of professionals standing together in office",
    profileHref: "/profile/example-professional-a",
  },
  {
    id: "firm-b",
    name: "Example advisory firm",
    type: "Firm · [markets]",
    tags: ["Accounting", "Audit support"],
    evidenceTitle: "Firm registration checked",
    evidenceSub: "Firm-level only — individuals verified separately",
    imageSrc: "/images/tech/9.png",
    imageAlt: "Advisory team meeting around boardroom table",
    profileHref: "/profile/example-advisory-firm",
  },
  {
    id: "prof-c",
    name: "Example professional B",
    type: "Individual · [market]",
    tags: ["Accounting"],
    evidenceTitle: "Identity checked",
    evidenceSub: "Credential: not established for this context",
    imageSrc: "/images/tech/10.png",
    imageAlt: "Professional candidate in client consultation meeting",
    profileHref: "/profile/example-professional-b",
  },
] as const;

export default function FinanceTrustEvidence() {
  const [activeFilter, setActiveFilter] = useState<string>("All service areas");
  const [selectedToCompare, setSelectedToCompare] = useState<string[]>([]);

  const toggleCompare = (id: string) => {
    setSelectedToCompare((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="search-compare-shortlist"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SEARCH, COMPARE & SHORTLIST
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Compare visible <br />
              trust evidence — <br />
              <span className="text-[#0E5A44]">not a ranking score.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Illustrative profiles only. Live results, ordering and filters come
            from the marketplace.
          </p>
        </div>

        {/* Main Wrapper Box with Container Shadow */}
        <div className="rounded-[28px] border border-black/10 overflow-hidden shadow-[0_4px_12px_#0000001A]">
          {/* Header Bar (#F6F4EF Background) */}
          <div className="bg-[#F6F4EF] p-4 sm:p-5 border-b border-black/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {["All service areas", "Professionals & firms"].map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`text-xs font-mono font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? "bg-white text-[#111827] border border-black/10 shadow-2xs"
                        : "text-[#6B7280] hover:text-[#111827]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E5A44]" />
              <span className="text-[11px] font-mono text-[#6B7280]">
                Example results · not live inventory
              </span>
            </div>
          </div>

          {/* Cards Grid Container */}
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {CARDS.map((card) => {
                const isCompared = selectedToCompare.includes(card.id);

                return (
                  <div
                    key={card.id}
                    className="bg-white rounded-[24px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Image */}
                      <div className="relative w-full aspect-[16/9] bg-gray-100 overflow-hidden">
                        <Image
                          src={card.imageSrc}
                          alt={card.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex flex-col gap-4">
                        <div>
                          <h3 className="text-base font-bold text-[#111827] mb-0.5">
                            {card.name}
                          </h3>
                          <p className="text-[11px] font-mono text-[#6B7280]">
                            {card.type}
                          </p>
                        </div>

                        {/* Skill Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {card.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-mono bg-[#F6F4EF] text-[#374151] border border-black/5 px-2.5 py-1 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Evidence Status Callout */}
                        <div className="bg-[#F6F4EF] rounded-xl p-3 border border-black/5 flex flex-col gap-0.5">
                          <p className="text-xs font-bold text-[#111827]">
                            {card.evidenceTitle}
                          </p>
                          <p className="text-[10.5px] font-mono text-[#6B7280]">
                            {card.evidenceSub}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="px-5 py-4 border-t border-black/10 flex items-center justify-between gap-2 bg-[#FCFBF9]">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isCompared}
                          onChange={() => toggleCompare(card.id)}
                          className="w-4 h-4 rounded-xs border-black/20 text-[#0E5A44] focus:ring-0 cursor-pointer"
                        />
                        <span className="text-xs font-mono text-[#374151]">
                          Compare
                        </span>
                      </label>

                      <Link
                        href={card.profileHref}
                        className="text-xs font-mono font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors"
                      >
                        View profile →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
