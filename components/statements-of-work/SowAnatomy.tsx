"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function SowAnatomy() {
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    {
      number: "01",
      title: "Engagement summary",
      subTitle: "Engagement summary",
      whatUsersSee: "PLAIN-LANGUAGE OBJECTIVE AND CONTEXT.",
      boundaryNote: "NOT A LEGAL OPINION.",
    },
    {
      number: "02",
      title: "Scope",
      subTitle: "Scope",
      whatUsersSee: "INCLUDED WORK, EXCLUSIONS AND DEPENDENCIES.",
      boundaryNote: "EXPLICIT BOUNDARIES.",
    },
    {
      number: "03",
      title: "Deliverables",
      subTitle: "Deliverables",
      whatUsersSee: "EXPECTED OUTPUTS AND ACCEPTANCE CRITERIA.",
      boundaryNote: "MEASURABLE COMPLETION.",
    },
    {
      number: "04",
      title: "Responsibilities",
      subTitle: "Responsibilities",
      whatUsersSee: "BUYER VS PROFESSIONAL OBLIGATIONS.",
      boundaryNote: "DIVIDED ACCOUNTABILITY.",
    },
    {
      number: "05",
      title: "Dependencies / assumptions",
      subTitle: "Dependencies / assumptions",
      whatUsersSee: "PRE-REQUISITES AND EXTERNAL FACTORS.",
      boundaryNote: "CONDITIONAL EXECUTION.",
    },
    {
      number: "06",
      title: "Milestone references",
      subTitle: "Milestone references",
      whatUsersSee: "TIMELINE AND PHASE GATES.",
      boundaryNote: "SCHEDULE ALIGNMENT.",
    },
    {
      number: "07",
      title: "Commercial references",
      subTitle: "Commercial references",
      whatUsersSee: "FEE STRUCTURE AND PAYMENT TERMS.",
      boundaryNote: "COMMERCIAL ANCHOR.",
    },
    {
      number: "08",
      title: "Attachments",
      subTitle: "Attachments",
      whatUsersSee: "SUPPORTING DOCUMENTS AND ARTIFACTS.",
      boundaryNote: "REFERENCE MATERIALS.",
    },
    {
      number: "09",
      title: "Version / change information",
      subTitle: "Version / change information",
      whatUsersSee: "CHANGE HISTORY AND AMENDMENT LOG.",
      boundaryNote: "AUDIT TRAIL.",
    },
    {
      number: "10",
      title: "Readiness projections",
      subTitle: "Readiness projections",
      whatUsersSee: "EXECUTION READINESS AND POLICY CHECKS.",
      boundaryNote: "GOVERNANCE CHECK.",
    },
  ];

  const current = sections[activeSection];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Tag and Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              SOW ANATOMY
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl max-w-145 font-semibold text-left tracking-tight max-w-3xl leading-[1.1]">
            Ten sections,{" "}
            <span className="text-[#0A6660] font-semibold">
              each with a clear boundary.
            </span>
          </h1>
        </div>

        {/* Main Split Layout: Left Menu List, Right Image with Overlay Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: List of 10 Sections */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {sections.map((sec, index) => {
              const isActive = activeSection === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveSection(index)}
                  className={`w-full text-left flex items-center justify-between p-4 rounded-xl transition-all duration-200 border ${
                    isActive
                      ? "bg-white shadow-sm border-[#E6E2D8]"
                      : "bg-transparent border-transparent hover:bg-black/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs font-mono font-semibold px-2 py-1 rounded ${
                        isActive
                          ? "bg-[#0A6660] text-white"
                          : "bg-[#EAE6DD] text-[#555555]"
                      }`}
                    >
                      {sec.number}
                    </span>
                    <span
                      className={`text-base font-semibold ${
                        isActive ? "text-[#1A1A1A]" : "text-[#555555]"
                      }`}
                    >
                      {sec.title}
                    </span>
                  </div>
                  {isActive && (
                    <ArrowRight className="w-4 h-4 text-[#0A6660]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Preview Image with Overlapping Card */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden aspect-[3/3] bg-neutral-200">
            <Image
              src="/images/statement/18.png"
              alt="SOW Anatomy Preview"
              fill
              className="object-cover"
            />

            {/* Overlapping Bottom Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-widest text-[#555555] uppercase">
                  SECTION {current.number}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-[#1A1A1A] mb-6">
                {current.subTitle}
              </h3>
              <div className="w-full h-[1px] bg-[#EAE6DD] mb-4"></div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[10px] font-mono text-[#555555] tracking-widest uppercase mb-1">
                    WHAT USERS SEE
                  </span>
                  <p className="text-xs font-mono text-[#1A1A1A] uppercase tracking-tight">
                    {current.whatUsersSee}
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-[#555555] tracking-widest uppercase mb-1">
                    BOUNDARY / NOTE
                  </span>
                  <p className="text-xs font-mono text-[#1A1A1A] uppercase tracking-tight">
                    {current.boundaryNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
