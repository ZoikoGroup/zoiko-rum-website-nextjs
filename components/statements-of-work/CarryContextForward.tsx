"use client";

import React, { useState } from "react";

export default function CarryContextForward() {
  const [activeTab, setActiveTab] = useState<
    "Buyer" | "Professional / firm" | "Platform"
  >("Buyer");

  const steps = [
    {
      number: "01",
      title: "Start",
      description:
        "Open an accepted proposal or requirement, or create a permitted SOW draft.",
    },
    {
      number: "02",
      title: "Carry forward",
      description: "Confirm supported scope and commercial context.",
    },
    {
      number: "03",
      title: "Structure",
      description: "Break work into scope items and deliverables.",
    },
    {
      number: "04",
      title: "Review",
      description: "Check the current version and unresolved items.",
    },
    {
      number: "05",
      title: "Govern",
      description: "Route policy, approval and signature dependencies.",
    },
    {
      number: "06",
      title: "Continue",
      description: "Link the current SOW into agreement and delivery.",
    },
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section with Tag, Title, and Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                PROPOSAL OR REQUIREMENT → SOW
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Carry context forward.{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                Don’t start over.
              </span>
            </h1>
          </div>

          {/* Tab Switcher */}
          <div className="bg-[#EBE7DF] p-1 rounded-full inline-flex items-center self-start lg:self-auto border border-[#E2DFD7]">
            {(["Buyer", "Professional / firm", "Platform"] as const).map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-white text-[#1A1A1A] shadow-sm"
                      : "text-[#555555] hover:text-[#1A1A1A]"
                  }`}
                >
                  {tab}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Steps Grid (6 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 w-full">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col justify-between"
            >
              <div>
                {/* Step Number */}
                <span className="text-3xl font-semibold text-[#0A6660] block mb-4 font-mono">
                  {step.number}
                </span>

                {/* Step Title */}
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-[#555555] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
