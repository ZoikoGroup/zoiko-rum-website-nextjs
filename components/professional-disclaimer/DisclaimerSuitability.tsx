"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
}

const checklistItems: ChecklistItem[] = [
  {
    id: "profile",
    title: "Professional profile",
    description: "Evidence of stated expertise and source-backed facts — you judge relevance.",
  },
  {
    id: "verification",
    title: "Verification state",
    description: "What was checked and how current — not a guarantee.",
  },
  {
    id: "reviews",
    title: "Reviews / reputation",
    description: "Historical platform signals — not a prediction or endorsement.",
  },
  {
    id: "proposal",
    title: "Proposal / scope",
    description: "Service, deliverables, assumptions, exclusions and commercial terms.",
  },
  {
    id: "jurisdiction",
    title: "Jurisdiction / authorization",
    description: "Confirm from the authoritative professional source where required.",
  },
  {
    id: "conflicts",
    title: "Conflicts / independence",
    description: "Don't assume the platform has run a professional conflict check.",
  },
  {
    id: "insurance",
    title: "Insurance / bonding",
    description: "Not implied unless an exact approved source says so.",
  },
  {
    id: "terms",
    title: "Engagement terms",
    description: "Read the proposal, SOW or contract and relevant platform terms.",
  },
];

export default function DisclaimerSuitability() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="suitability"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — BUYER SUITABILITY
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Trust signals are inputs{" "}
            <span className="text-[#0B6657]">— the decision is yours.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mt-2">
            A quick checklist before you engage. It doesn&apos;t waive any legal rights.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: 8-Item Checklist (7 cols) */}
          <div className="col-span-7 flex flex-col gap-2.5">
            {checklistItems.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className={`w-full text-left bg-white rounded-xl border p-3.5 sm:p-4 flex items-start gap-3 transition-all cursor-pointer ${
                    isChecked
                      ? "border-[#0B6657] bg-[#FAFDFB] shadow-xs"
                      : "border-gray-200/80 hover:border-gray-300"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 transition-colors border ${
                      isChecked
                        ? "bg-[#0B6657] border-[#0B6657] text-white"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>

                  <div>
                    <span className="text-xs sm:text-[13px] font-bold text-[#0D1C27] block mb-0.5">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-[#5A6A78] leading-tight block">
                      {item.description}
                    </span>
                  </div>
                </button>
              );
            })}

            <div className="text-[11px] font-mono text-[#8A9BA8] pt-2">
              {checkedIds.length} of {checklistItems.length} reviewed — the decision is yours.
            </div>
          </div>

          {/* Right Column: Visual with pd7.png and bottom callout pill (5 cols) */}
          <div className="col-span-5 relative flex items-center justify-center w-full">
            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg aspect-[460/540] bg-gray-100">
              <Image
                src="/images/Professional-Disclaimer/pd7.png"
                alt="Buyer evaluating professional services with coffee"
                fill
                className="object-cover"
              />

              {/* Floating Pill on bottom */}
              <div className="absolute left-4 right-4 bottom-5 bg-white/95 backdrop-blur-xs border border-gray-200/80 rounded-2xl p-3 shadow-md">
                <p className="text-[10px] sm:text-[11px] text-[#0D1C27] leading-snug">
                  <span className="font-bold">Buyer chooses.</span> ZoikoRum records the workflow where supported but doesn&apos;t guarantee fit or outcome.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — BUYER SUITABILITY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Trust signals are inputs{" "}
            <span className="text-[#0B6657]">— the decision is yours.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed mt-1">
            A quick checklist before you engage. It doesn&apos;t waive any legal rights.
          </p>
        </div>

        {/* 8-Item Checklist Stacked */}
        <div className="flex flex-col gap-2.5 mb-3">
          {checklistItems.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`w-full text-left bg-white rounded-xl border p-3.5 flex items-start gap-3 transition-all ${
                  isChecked
                    ? "border-[#0B6657] bg-[#FAFDFB] shadow-2xs"
                    : "border-gray-200/90"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                    isChecked
                      ? "bg-[#0B6657] border-[#0B6657] text-white"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>

                <div>
                  <span className="text-xs font-bold text-[#0D1C27] block mb-0.5">
                    {item.title}
                  </span>
                  <span className="text-[10px] text-[#5A6A78] leading-tight block">
                    {item.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Counter */}
        <div className="text-[10px] font-mono text-[#8A9BA8] mb-5">
          {checkedIds.length} of {checklistItems.length} reviewed — the decision is yours.
        </div>

        {/* Mobile Visual: pd26.png with callout */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/220] bg-gray-100">
          <Image
            src="/images/Professional-Disclaimer/pd26.png"
            alt="Office workspace context"
            fill
            className="object-cover"
          />

          <div className="absolute left-3 right-3 bottom-3 bg-white/95 backdrop-blur-xs border border-gray-200/80 rounded-xl p-2.5 shadow-xs">
            <p className="text-[10px] text-[#0D1C27] leading-tight">
              <span className="font-bold">Buyer chooses.</span> ZoikoRum records the workflow where supported but doesn&apos;t guarantee fit or outcome.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
