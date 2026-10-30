"use client";

import React, { useState } from "react";

interface GlossaryTerm {
  id: string;
  label: string;
  category: string;
  meaning: string;
  avoid: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "operated-by",
    label: "Operated by",
    category: "OPERATED BY",
    meaning: "Zoiko Tech Inc. operates the Zoikorum marketplace/platform.",
    avoid: '"Owned by", unless sourced.',
  },
  {
    id: "group-affiliation",
    label: "Group affiliation",
    category: "GROUP AFFILIATION",
    meaning: "A Zoiko Group company. Approved context for corporate grouping.",
    avoid:
      "Direct subsidiary percentage, control, or ultimate holding statements.",
  },
  {
    id: "marketplace-brand",
    label: "Marketplace / brand",
    category: "MARKETPLACE / BRAND",
    meaning:
      "Zoikorum™ is the public brand and professional engagement platform.",
    avoid: "Treating the brand name as a separate legal incorporation.",
  },
  {
    id: "legal-operator",
    label: "Legal operator",
    category: "LEGAL OPERATOR",
    meaning:
      "Zoiko Tech Inc. is named by approved sources as the legal operator.",
    avoid: "Universal counterparty status for every transaction or agreement.",
  },
  {
    id: "independent-professional",
    label: "Independent professional",
    category: "INDEPENDENT PROFESSIONAL",
    meaning:
      "Professionals delivering services through the marketplace independently.",
    avoid: "Employees, agents, or direct representatives of Zoiko Tech Inc.",
  },
  {
    id: "professional-services-organization",
    label: "Professional-services organization",
    category: "PROFESSIONAL-SERVICES ORGANIZATION",
    meaning:
      "Firms offering specialized solutions via independent engagement terms.",
    avoid: "Corporate subsidiaries, affiliates, or internal operational units.",
  },
  {
    id: "headquarters",
    label: "Headquarters",
    category: "HEADQUARTERS",
    meaning: "Approved corporate presence facts (e.g., Sacramento, London).",
    avoid:
      "Evidence of universal licensing, tax domicile, or regional legal incorporation.",
  },
];

export default function CorporateGlossarySection() {
  const [activeTermId, setActiveTermId] = useState<string>("operated-by");

  const currentTerm =
    GLOSSARY_TERMS.find((t) => t.id === activeTermId) || GLOSSARY_TERMS[0];

  return (
    <section
      id="corporate-glossary"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              CORPORATE GLOSSARY
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
            The words we use <span className="text-[#0E5A44]">—</span> <br />
            <span className="text-[#0E5A44]">and the ones we don&apos;t.</span>
          </h2>
        </div>

        {/* Master Content Layout: Buttons Left / Meaning & Avoid Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Term Pills / Buttons */}
          <div className="lg:col-span-5 flex flex-wrap gap-2.5">
            {GLOSSARY_TERMS.map((term) => {
              const isActive = activeTermId === term.id;

              return (
                <button
                  key={term.id}
                  type="button"
                  onClick={() => setActiveTermId(term.id)}
                  className={`px-4 py-3 rounded-full border text-xs sm:text-sm transition-all cursor-pointer font-medium ${
                    isActive
                      ? "bg-[#0F151B] text-white border-[#0F151B] shadow-sm font-bold"
                      : "bg-white text-[#4B5563] border-black/15 hover:border-black/30 hover:text-[#111827]"
                  }`}
                >
                  {term.label}
                </button>
              );
            })}
          </div>

          {/* Right Column: Split Meaning vs Avoid Display Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {/* Meaning on This Page Card */}
            <div className="bg-white rounded-[24px] p-6 sm:p-7 border border-black/10 shadow-[0_4px_12px_#0000000D] flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase">
                  {currentTerm.category}
                </span>
                <span className="font-mono text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                  MEANING ON THIS PAGE
                </span>
              </div>

              <p className="text-xs sm:text-[13px] font-mono text-[#111827] uppercase leading-relaxed font-semibold">
                {currentTerm.meaning}
              </p>
            </div>

            {/* Avoid Card */}
            <div className="bg-[#FAF4E6] rounded-[24px] p-6 sm:p-7 border border-amber-200/80 shadow-[0_4px_12px_#0000000D] flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[10px] font-bold tracking-widest text-transparent uppercase select-none">
                  &nbsp;
                </span>
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#92400E] uppercase">
                  AVOID
                </span>
              </div>

              <p className="text-xs sm:text-[13px] font-mono text-[#92400E] uppercase leading-relaxed font-semibold">
                {currentTerm.avoid}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
