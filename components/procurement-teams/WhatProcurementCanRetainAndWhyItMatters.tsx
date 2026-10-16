"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function WhatProcurementCanRetainAndWhyItMatters() {
  const [activeStep, setActiveStep] = useState(0);

  const retentionItems = [
    {
      id: "01",
      title: "Requirement history",
      description:
        "Need/context versions and actor attribution — what was requested and when it changed.",
    },
    {
      id: "02",
      title: "Verification / eligibility reference",
      description:
        "What was checked and current status, as permitted — without exposing raw evidence.",
    },
    {
      id: "03",
      title: "Approval evidence",
      description:
        "Decision request, authority, outcome and object/version reference.",
    },
    {
      id: "04",
      title: "Contract / change record",
      description:
        "Executed and current versions with amendment/change references.",
    },
    {
      id: "05",
      title: "Delivery / acceptance reference",
      description: "Milestone/acceptance state where applicable.",
    },
    {
      id: "06",
      title: "Payment-state reference",
      description:
        "Funding/release/hold/refund/payout references where supported — no duplicate finance system.",
    },
    {
      id: "07",
      title: "Audit export",
      description:
        "Authorized, source-linked event/report packages where supported.",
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
                EVIDENCE &amp; PROCUREMENT RECORDS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              What procurement can retain{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                — and why it matters.
              </span>
            </h1>
          </div>

          {/* Right Link */}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start md:self-auto mb-2"
          >
            Records &amp; Exports
            <ArrowRight className="w-4 h-4 text-[#0A6660]" />
          </a>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Column: Hero Image */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/pro/12.png"
              alt="Procurement records and evidence review workspace"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Vertical List with Timeline Line & Circle Nodes */}
          <div className="lg:col-span-7 flex flex-col gap-6 relative">
            {/* Connecting Vertical Line */}
            <div className="absolute left-[39px] sm:left-[68px] top-6 bottom-6 w-[1px] bg-[#E6E2D8] z-0" />

            {retentionItems.map((item, index) => {
              const isSelected = activeStep === index;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveStep(index)}
                  className={`relative z-10 flex items-start gap-4 sm:gap-6 cursor-pointer group p-2 sm:p-3 rounded-2xl transition-colors ${
                    isSelected ? "shadow-xs" : "hover:bg-white/30"
                  }`}
                >
                  {/* Step ID Label */}
                  <span className="font-mono text-xs font-semibold text-[#777777] w-5 text-right pt-0.5 flex-shrink-0">
                    {item.id}
                  </span>

                  {/* Circular Node */}
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 bg-[#F7F5F0] transition-colors mt-0.5 ${
                      isSelected
                        ? "border-[#0A6660] bg-white"
                        : "border-[#36B3A8] group-hover:border-[#0A6660]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full transition-transform ${
                        isSelected
                          ? "bg-[#0A6660] scale-100"
                          : "bg-transparent scale-0"
                      }`}
                    />
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col gap-1 pr-2">
                    <h3
                      className={`text-sm sm:text-base font-semibold transition-colors ${
                        isSelected
                          ? "text-[#0A6660]"
                          : "text-[#1A1A1A] group-hover:text-[#0A6660]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                      {item.description}
                    </p>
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
