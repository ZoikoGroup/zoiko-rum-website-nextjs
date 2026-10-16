"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function ReadTheRequirementsDontRewriteThem() {
  const [selectedRow, setSelectedRow] = useState(2);

  const requirements = [
    {
      id: "01",
      title: "Identity / trust",
      status: "Pass",
      statusStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
    },
    {
      id: "02",
      title: "Credential / standing",
      status: "Pass",
      statusStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
    },
    {
      id: "03",
      title: "Jurisdiction / service",
      status: "Unable to evaluate",
      statusStyle: "bg-neutral-100 text-[#555555] border-[#E6E2D8]",
    },
    {
      id: "04",
      title: "Contract requirement",
      status: "Action required",
      statusStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
    },
    {
      id: "05",
      title: "Approval requirement",
      status: "Pending",
      statusStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
    },
    {
      id: "06",
      title: "Payment-control requirement",
      status: "Not evaluated",
      statusStyle: "bg-neutral-100 text-[#777777] border-[#E6E2D8]",
    },
    {
      id: "07",
      title: "Exception rule",
      status: "Available",
      statusStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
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
                REQUIREMENT &amp; POLICY CONTEXT
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Read the requirements —{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                don&apos;t rewrite them.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            An interpretation surface, not a Policy Engine authoring tool.
            Select a requirement row.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column: Interactive Requirements Table Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E6E2D8] shadow-sm overflow-hidden flex flex-col">
            {/* Table Header Bar */}
            <div className="p-6 border-b border-[#E6E2D8] flex items-center justify-between bg-[#F7F5F0]">
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                Requirements · External specialist requirement v2
              </span>
              <span className="font-mono text-[9px] px-2.5 py-1 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] uppercase font-semibold">
                EXAMPLE
              </span>
            </div>

            {/* Table Rows */}
            <div className="flex flex-col">
              {requirements.map((req, index) => {
                const isSelected = selectedRow === index;
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedRow(index)}
                    className={`w-full px-6 py-4 flex items-center justify-between border-b border-[#F2EFE9] last:border-0 transition-colors cursor-pointer text-left ${
                      isSelected
                        ? "bg-[#E1EEEB]"
                        : "bg-white hover:bg-[#F9F8F5]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-7 h-7 rounded-full bg-[#FFFFFF0] border border-[#D3CCBF] text-[#777777] flex items-center justify-center font-mono text-xs font-semibold">
                        {req.id}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                        {req.title}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-mono font-medium border ${req.statusStyle}`}
                    >
                      {req.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-square w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/pro/7.png"
              alt="Requirements and policy context meeting workspace"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
