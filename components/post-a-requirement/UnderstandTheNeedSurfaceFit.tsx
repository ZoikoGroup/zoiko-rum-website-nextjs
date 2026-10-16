"use client";

import React from "react";
import Image from "next/image";

export default function UnderstandTheNeedSurfaceFit() {
  const workflowSteps = [
    {
      id: "01",
      image: "/images/post/7.png",
      title: "Understand your need",
      description:
        "The confirmed requirement becomes structured context — your words preserved.",
    },
    {
      id: "02",
      image: "/images/post/8.png",
      title: "Help surface fit",
      description:
        "Relevant services and professionals, with profile-level verification and eligibility.",
    },
    {
      id: "03",
      image: "/images/post/9.png",
      title: "Continue into a governed engagement",
      description:
        "Proposals, contracts and payment workflows where your program supports them.",
    },
  ];

  return (
    <section
      id="how-its-used"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Section Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              HOW ZOIKORUM USES THE REQUIREMENT
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.08]">
            Understand the need. Surface fit.{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              Continue governed.
            </span>
          </h1>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch w-full">
          {workflowSteps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-3xl border border-[#E6E2D8] shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Image Header Container */}
              <div className="relative aspect-[16/10] w-full bg-neutral-200 border-b border-[#E6E2D8]">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-8 flex flex-col gap-3 flex-grow justify-start">
                <span className="font-mono text-xs font-semibold text-[#0A6660]">
                  {step.id}
                </span>

                <h3 className="text-lg sm:text-xl font-semibold text-[#1A1A1A] leading-snug">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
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
