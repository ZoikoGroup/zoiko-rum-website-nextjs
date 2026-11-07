"use client";

import React from "react";
import {
  AlignLeft,
  Search,
  FileText,
  Sparkles,
  ShieldCheck,
  FileCheck,
  CreditCard,
  User,
} from "lucide-react";

interface FeatureAdviceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const adviceFeatures: FeatureAdviceCard[] = [
  {
    icon: <AlignLeft className="w-4 h-4 text-[#5A6A78]" />,
    title: "Category descriptions",
    description:
      "Explain service categories — never individualized legal, accounting, tax or investment advice.",
  },
  {
    icon: <Search className="w-4 h-4 text-[#5A6A78]" />,
    title: "Search filters & matching",
    description:
      "Discovery assistance — not a recommendation or suitability determination.",
  },
  {
    icon: <FileText className="w-4 h-4 text-[#5A6A78]" />,
    title: "Templates & checklists",
    description: "General workflow aids — not substitute advice.",
  },
  {
    icon: <Sparkles className="w-4 h-4 text-[#5A6A78]" />,
    title: "AI summaries & drafting",
    description:
      "Assistive product output — not an authoritative professional opinion.",
  },
  {
    icon: <ShieldCheck className="w-4 h-4 text-[#5A6A78]" />,
    title: "Verification information",
    description: "A trust input — not advice or an outcome prediction.",
  },
  {
    icon: <FileCheck className="w-4 h-4 text-[#5A6A78]" />,
    title: "Contract workflow",
    description:
      "Records scope and terms — ZoikoRum doesn't interpret legal effect for you.",
  },
  {
    icon: <CreditCard className="w-4 h-4 text-[#5A6A78]" />,
    title: "Payment workflow",
    description:
      "Records and protects payment state where supported — not financial advice.",
  },
  {
    icon: <User className="w-4 h-4 text-[#5A6A78]" />,
    title: "Professional deliverable",
    description:
      "The adviser or firm owns the service content and professional responsibility.",
  },
];

export default function DisclaimerNoAdvice() {
  return (
    <section
      id="no-advice"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — NO PROFESSIONAL ADVICE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Platform features inform.
            <br />
            <span className="text-[#0B6657]">Professionals advise.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mt-2">
            How each part of the product relates to regulated professional advice.
          </p>
        </div>

        {/* 8 Feature Cards (2 Columns) */}
        <div className="grid grid-cols-2 gap-4">
          {adviceFeatures.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-5 shadow-xs hover:border-gray-300 transition-colors flex items-start gap-3.5"
            >
              <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xs sm:text-[13px] font-bold text-[#0D1C27] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5A6A78] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — NO PROFESSIONAL ADVICE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Platform features inform.
            <br />
            <span className="text-[#0B6657]">Professionals advise.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed mt-1">
            How each part of the product relates to regulated professional advice.
          </p>
        </div>

        {/* 8 Cards Stacked Vertically */}
        <div className="flex flex-col gap-3">
          {adviceFeatures.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-2xs flex items-start gap-3"
            >
              <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#0D1C27] mb-0.5">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#5A6A78] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
