"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function WhenSomethingChangesTheRecordSaysSo() {
  const [selectedScenario, setSelectedScenario] = useState(3);

  const scenarios = [
    {
      id: "01",
      title: "Exception allowed",
      subtitle: "Permits explicit policy exceptions within scoped parameters.",
    },
    {
      id: "02",
      title: "Exception pending",
      subtitle:
        "Exception request is currently under review by authorized approver.",
    },
    {
      id: "03",
      title: "Exception approved",
      subtitle:
        "Exception approved with recorded justification and designated expiration.",
    },
    {
      id: "04",
      title: "Material change",
      subtitle:
        "Invalidates stale approval/exception eligibility as required and prompts re-evaluation.",
    },
    {
      id: "05",
      title: "Policy changed",
      subtitle:
        "Policy Engine update triggers automatic state recalculation across engagements.",
    },
    {
      id: "06",
      title: "Contract changed",
      subtitle:
        "New SOW version supersedes previous commitments and resets dependent controls.",
    },
  ];

  const activeData = scenarios[selectedScenario];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              EXCEPTIONS, CHANGE &amp; REAPPROVAL
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.08]">
            When something changes,{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              the record says so.
            </span>
          </h1>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Column: Vertical Scenario List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {scenarios.map((sc, index) => {
              const isSelected = selectedScenario === index;

              return (
                <button
                  key={sc.id}
                  onClick={() => setSelectedScenario(index)}
                  className={`w-full p-4 sm:p-5 rounded-2xl flex items-center justify-between transition-all cursor-pointer border text-left ${
                    isSelected
                      ? "bg-white border-[#E6E2D8] shadow-[0_4px_12px_#0000001A]"
                      : "bg-white border-transparent hover:bg-[#F7F5F0]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`w-8 h-8 rounded-xl font-mono text-xs font-semibold flex items-center justify-center ${
                        isSelected
                          ? "bg-[#0A6660] text-white"
                          : "bg-[#EAE6DD] text-[#777777]"
                      }`}
                    >
                      {sc.id}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold ${
                        isSelected ? "text-[#1A1A1A]" : "text-[#555555]"
                      }`}
                    >
                      {sc.title}
                    </span>
                  </div>

                  {isSelected && (
                    <ArrowRight className="w-4 h-4 text-[#0A6660]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Hero Image with Overlaid Scenario Details Card */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/pro/11.png"
                alt={activeData.title}
                fill
                className="object-cover"
              />

              {/* Overlaid Details Card at Bottom */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-[#E6E2D8] shadow-lg flex flex-col gap-2">
                <span className="font-mono text-[9px] text-[#0A6660] tracking-widest uppercase font-semibold">
                  SCENARIO {activeData.id}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-[#1A1A1A]">
                  {activeData.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {activeData.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
