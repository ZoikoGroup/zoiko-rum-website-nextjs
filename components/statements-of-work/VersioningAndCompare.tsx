"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Info } from "lucide-react";

export default function VersioningAndCompare() {
  const [selectedVersion, setSelectedVersion] = useState("v4");

  const versions = [
    {
      id: "v2",
      title: "Draft",
      status: "Draft",
      badgeBg: "bg-[#F2EFE9] text-[#777777]",
      isCurrent: false,
    },
    {
      id: "v3",
      title: "In review",
      status: "Superseded",
      badgeBg: "bg-[#F2EFE9] text-[#777777]",
      isCurrent: false,
    },
    {
      id: "v4",
      title: "Current baseline",
      status: "Executed baseline",
      badgeBg: "bg-[#EAF2F0] text-[#0A6660]",
      isCurrent: true,
    },
    {
      id: "v5",
      title: "Amendment draft",
      status: "Draft",
      badgeBg: "bg-[#FDF6E2] text-[#8C6D1B]",
      isCurrent: false,
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                VERSIONING & COMPARE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Always know{" "}
              <span className="text-[#0A6660] font-semibold">
                which version governs.
              </span>
            </h1>
          </div>

          {/* Top Right Compare Button */}
          <div>
            <a
              href="#"
              className="inline-flex items-center justify-center bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-5 py-2.5 rounded-xl transition-colors duration-150 shadow-sm"
            >
              Compare v4 → v5
            </a>
          </div>
        </div>

        {/* Timeline Flow */}
        <div className="relative mb-8 px-4 sm:px-8">
          {/* Connecting Line */}
          <div className="absolute top-7 left-12 right-12 h-[1px] bg-[#E2DDD3] z-0 hidden sm:block" />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 relative z-10">
            {versions.map((ver) => {
              const isSelected = selectedVersion === ver.id;
              return (
                <div
                  key={ver.id}
                  onClick={() => setSelectedVersion(ver.id)}
                  className="flex flex-col items-center sm:items-start cursor-pointer group"
                >
                  {/* Version Circle Node */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-semibold text-lg mb-4 transition-all duration-200 border ${
                      ver.isCurrent
                        ? "bg-[#0A6660] text-white border-[#0A6660] shadow-sm"
                        : isSelected
                          ? "bg-[#111827] text-white border-[#111827]"
                          : "bg-white text-[#1A1A1A] border-[#E2DDD3] group-hover:border-[#1A1A1A]"
                    }`}
                  >
                    {ver.id}
                  </div>

                  {/* Title & Status */}
                  <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1.5">
                    {ver.title}
                  </h4>
                  <span
                    className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${ver.badgeBg}`}
                  >
                    {ver.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Baseline Info Card */}
        <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4 shadow-sm">
          <div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">
              v4 · Current baseline
            </h3>
            <p className="text-[#555555] text-sm leading-relaxed">
              The governing version. Delivery runs against v4 until a successor
              is activated.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 self-start md:self-auto flex-shrink-0">
            <a
              href="#"
              className="inline-flex items-center justify-center bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-5 py-2.5 rounded-xl transition-colors duration-150"
            >
              Compare
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-5 py-2.5 rounded-xl transition-colors duration-150"
            >
              Change flow
            </a>
          </div>
        </div>

        {/* Disclaimer Note */}
        <div className="flex items-center gap-2 text-xs text-[#777777] mb-12">
          <Info className="w-3.5 h-3.5 flex-shrink-0 text-[#888888]" />
          <span>
            Example/demo labels only. Actual state names map to approved runtime
            vocabulary.
          </span>
        </div>

        {/* Bottom Image Grid (2 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* Card 1 */}
          <div className="relative group rounded-3xl overflow-hidden aspect-[16/9] bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/statement/24.png"
              alt="The baseline governs"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="bg-white/90 backdrop-blur-md text-[#1A1A1A] text-xs font-semibold px-4 py-2 rounded-xl border border-white/40 shadow-sm">
                The baseline governs
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative group rounded-3xl overflow-hidden aspect-[16/9] bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/statement/25.png"
              alt="Every change compared"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="bg-white/90 backdrop-blur-md text-[#1A1A1A] text-xs font-semibold px-4 py-2 rounded-xl border border-white/40 shadow-sm">
                Every change compared
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
