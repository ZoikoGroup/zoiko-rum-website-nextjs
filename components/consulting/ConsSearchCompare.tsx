import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProfileCard {
  title: string;
  meta: string;
  tags: string[];
  evidenceTitle: string;
  evidenceDesc: string;
  imageSrc: string;
  imageAlt: string;
}

const PROFILE_CARDS: ProfileCard[] = [
  {
    title: "Example consultant A",
    meta: "Individual · [market] · hybrid",
    tags: ["Corporate strategy", "Market research"],
    evidenceTitle: "Relevant experience evidenced",
    evidenceDesc: "Provenance: [source] — no outcome claims",
    imageSrc: "/images/cons/8.png",
    imageAlt: "Example consultant working at desk",
  },
  {
    title: "Example consulting firm",
    meta: "Firm · [markets]",
    tags: ["Operations", "Transformation", "PMO"],
    evidenceTitle: "Firm registration checked",
    evidenceDesc: "Firm-level only — individuals verified separately",
    imageSrc: "/images/cons/9.png",
    imageAlt: "Consulting team collaborating in office",
  },
  {
    title: "Example consultant B",
    meta: "Individual · [market]",
    tags: ["PMO", "Transformation"],
    evidenceTitle: "Identity checked",
    evidenceDesc: "Certification: not established",
    imageSrc: "/images/cons/10.png",
    imageAlt: "Consultants reviewing documents",
  },
] as const;

export default function ConsSearchCompare() {
  return (
    <section
      id="search-compare"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SEARCH, COMPARE & SHORTLIST
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Evaluate fit{" "}
              <span className="text-[#0E5A44]">
                — not an unsupported “best.”
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Illustrative profiles. Matching uses approved factors and never
            replaces your judgment.
          </p>
        </div>

        {/* Outer Demo Container (#F7F5F0 Background) */}
         <div className="rounded-[32px] border border-black/10 shadow-sm">
          {/* Filter Bar / Table Header (#F6F4EF) */}
          <div className="bg-[#F6F4EF] rounded-t-[32px] p-4 sm:p-5 border border-black/5 flex flex-col sm:flex-row sm:items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="bg-white text-[#111827] text-xs font-semibold px-4 py-2 rounded-xl border border-black/10 shadow-2xs">
                All service areas
              </button>
              <button className="bg-white text-[#111827] text-xs font-semibold px-4 py-2 rounded-xl border border-black/10 shadow-2xs">
                Consultants & firms
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280]">
              <span className="w-2 h-2 rounded-full bg-[#0E5A44]" />
              <span>Example results · not live inventory</span>
            </div>
          </div>

          {/* 3 White Profile Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PROFILE_CARDS.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-b-[24px] p-5 flex flex-col justify-between"
              >
                <div>
                  {/* Card Image Header */}
                  <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-4 bg-gray-100">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Title & Metadata */}
                  <h3 className="text-base font-bold text-[#111827] mb-1">
                    {card.title}
                  </h3>
                  <p className="text-[11px] text-[#6B7280] font-mono mb-3">
                    {card.meta}
                  </p>

                  {/* Tag Chips (#F6F4EF) */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {card.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[#374151] text-[10px] font-mono font-medium px-2.5 py-1 rounded-full border border-black/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Checked Evidence Box (#F6F4EF) */}
                  <div className="bg-[#F6F4EF] rounded-xl p-3.5 border border-black/10 mb-6">
                    <span className="text-xs font-bold text-[#111827] block mb-0.5">
                      {card.evidenceTitle}
                    </span>
                    <span className="text-[11px] text-[#6B7280] block font-mono">
                      {card.evidenceDesc}
                    </span>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-black/10">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-black/20 text-[#0E5A44] focus:ring-[#0E5A44]"
                    />
                    <span className="text-xs text-[#4B5563] font-medium">
                      Compare
                    </span>
                  </label>

                  <Link
                    href="#"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E5A44] hover:text-[#0B4836] transition-colors"
                  >
                    <span>View profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
