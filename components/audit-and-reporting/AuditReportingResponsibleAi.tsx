"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

type AiRule = {
  useCase: string;
  allowed: string;
  notAllowed: string;
};

const AI_RULES: AiRule[] = [
  {
    useCase: "Timeline summary",
    allowed:
      "Summarize permitted events with an “AI-assisted summary” label and source links.",
    notAllowed:
      "Omit contradictory events, invent context, or present a summary as source evidence.",
  },
  {
    useCase: "Change explanation",
    allowed:
      "Highlight differences between source versions when both are available.",
    notAllowed:
      "Decide whether a change was legally or materially significant unless governed rules define it.",
  },
  {
    useCase: "Report narrative",
    allowed:
      "Draft a plain-language description of visible metrics and trends.",
    notAllowed:
      "Make causal claims, compliance conclusions or unsupported risk judgments.",
  },
  {
    useCase: "Anomaly cue (future)",
    allowed:
      "Surface unusual patterns for human review if model governance permits.",
    notAllowed:
      "Sanction, block, suspend, reject or accuse anyone based on anomaly output alone.",
  },
  {
    useCase: "Export assistance",
    allowed:
      "Suggest relevant record categories based on the stated purpose.",
    notAllowed:
      "Expand scope beyond permission or purpose.",
  },
];

export default function AuditReportingResponsibleAi() {
  return (
    <section
      id="responsible-ai"
      className="w-full bg-[#F6F4EE] py-16 lg:py-24 border-b border-stone-200/80"
    >
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col justify-start items-start gap-10 lg:gap-12">
        {/* Section Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Responsible AI
              </span>
            </div>

            <div className="flex flex-col">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                AI can summarize.
              </h2>
              <div className="text-gray-900 text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                Source evidence governs.
              </div>
            </div>
          </div>

          <div className="lg:mb-2">
            <Link
              href="#responsible-ai"
              className="inline-flex items-center gap-2 text-gray-900 hover:text-teal-800 transition-colors text-base font-normal font-['Geist'] group cursor-pointer"
            >
              <span>AI Transparency</span>
              <ArrowRight className="w-4 h-4 text-teal-800 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Responsible AI Rules Table Card */}
        <div className="w-full bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden">
          {/* Table Header */}
          <div className="w-full border-b border-stone-200 flex flex-col md:flex-row items-stretch bg-stone-50/40">
            <div className="w-full md:w-56 px-6 py-3.5 flex items-center shrink-0">
              <span className="text-stone-400 text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                AI use
              </span>
            </div>
            <div className="flex-1 px-6 py-3.5 md:border-l border-stone-200 flex items-center">
              <span className="text-stone-400 text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                Allowed with controls
              </span>
            </div>
            <div className="flex-1 px-6 py-3.5 md:border-l border-stone-200 bg-[#F9F9F8] flex items-center">
              <span className="text-stone-400 text-xs font-normal font-['Geist_Mono'] uppercase tracking-wider">
                Not allowed
              </span>
            </div>
          </div>

          {/* Table Body Rows */}
          <div className="divide-y divide-stone-200">
            {AI_RULES.map((rule) => (
              <div
                key={rule.useCase}
                className="w-full flex flex-col md:flex-row items-stretch hover:bg-stone-50/30 transition-colors"
              >
                {/* Column 1: AI Use */}
                <div className="w-full md:w-56 px-6 py-4 flex items-center shrink-0">
                  <span className="text-gray-900 text-sm font-semibold font-['Geist'] leading-5">
                    {rule.useCase}
                  </span>
                </div>

                {/* Column 2: Allowed with Controls */}
                <div className="flex-1 min-h-[72px] px-6 py-4 md:border-l border-stone-200 flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#EAF3F1] border border-[#B9D7D2] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-teal-800 stroke-[3]" />
                  </div>
                  <p className="text-gray-900 text-sm font-normal font-['Geist'] leading-relaxed">
                    {rule.allowed}
                  </p>
                </div>

                {/* Column 3: Not Allowed */}
                <div className="flex-1 min-h-[72px] px-6 py-4 md:border-l border-stone-200 bg-[#F9F9F8] flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#FDF2F2] border border-[#F8B4B4] flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-2.5 h-2.5 text-red-600 stroke-[3]" />
                  </div>
                  <p className="text-stone-700 text-sm font-normal font-['Geist'] leading-relaxed">
                    {rule.notAllowed}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Block: Image (34).png + Derived Artifact Explanation */}
        <div className="w-full flex flex-col md:flex-row items-center gap-6 lg:gap-8 pt-1">
          {/* Left: Photographic Asset */}
          <div className="relative w-full md:w-[411px] h-[200px] sm:h-[210px] rounded-2xl overflow-hidden shrink-0 shadow-sm border border-stone-300/80 bg-stone-200">
            <Image
              src="/images/audit-and-reporting/image (34).png"
              alt="Person working on laptop with AI-assisted reporting interface"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 411px"
            />
            <div className="absolute inset-0 rounded-2xl shadow-[inset_0px_0px_0px_1px_rgba(20,26,33,0.06)] pointer-events-none" />
          </div>

          {/* Right: Explanatory Copy */}
          <div className="flex-1">
            <p className="text-stone-600 text-base font-normal font-['Geist'] leading-7">
              <span className="font-semibold text-gray-900">
                AI-generated narrative is a derived artifact.
              </span>{" "}
              It carries an “AI-assisted summary” label and source links. If the
              underlying event set changes, the UI shows that an earlier summary
              may no longer represent the current view.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
