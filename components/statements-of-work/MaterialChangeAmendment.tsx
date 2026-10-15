import React from "react";
import Image from "next/image";

export default function MaterialChangeAmendment() {
  const steps = [
    {
      number: "01",
      title: "Propose change",
      description:
        "An authorized actor edits a successor draft; the baseline is unchanged.",
    },
    {
      number: "02",
      title: "State reason",
      description:
        "Reason/category captured where policy requires; actor and time recorded.",
    },
    {
      number: "03",
      title: "Detect material dimensions",
      description:
        "Configured dimensions that may affect readiness are marked.",
    },
    {
      number: "04",
      title: "Re-evaluate",
      description:
        "Policy, approval, contract and signature dependencies re-evaluate the new version.",
    },
    {
      number: "05",
      title: "Compare",
      description: "Participants compare the draft with the current baseline.",
    },
    {
      number: "06",
      title: "Govern",
      description:
        "Required reviewers, approvers and signatories act on the new version.",
    },
    {
      number: "07",
      title: "Activate successor",
      description:
        "Only authoritative execution makes the successor the new baseline.",
    },
    {
      number: "08",
      title: "Preserve history",
      description:
        "The prior baseline and decisions remain read-only evidence.",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Tag & Main Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              MATERIAL CHANGE / AMENDMENT
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.1]">
            The baseline never moves{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              until a successor is activated.
            </span>
          </h1>
        </div>

        {/* Top Two Images Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 w-full">
          {/* Image 1 Card */}
          <div className="relative group rounded-3xl overflow-hidden aspect-[25/9] bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/statement/26.png"
              alt="Propose in a successor draft"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="bg-white/90 backdrop-blur-md text-[#1A1A1A] text-xs font-semibold px-4 py-2 rounded-xl border border-white/40 shadow-sm">
                Propose in a successor draft
              </span>
            </div>
          </div>

          {/* Image 2 Card */}
          <div className="relative group rounded-3xl overflow-hidden aspect-[25/9] bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/statement/27.png"
              alt="History preserved"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="bg-white/90 backdrop-blur-md text-[#1A1A1A] text-xs font-semibold px-4 py-2 rounded-xl border border-white/40 shadow-sm">
                History preserved
              </span>
            </div>
          </div>
        </div>

        {/* 8-Step Grid Box Container */}
        <div className="bg-[#F2EFE8]/60 rounded-3xl border border-[#E2DDD3] overflow-hidden shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const isRightCol = (index + 1) % 4 === 0;
            const isBottomRow = index >= 4;

            return (
              <div
                key={index}
                className={`p-8 flex flex-col justify-between ${
                  !isRightCol ? "lg:border-r border-[#E2DDD3]" : ""
                } ${!isBottomRow ? "border-b border-[#E2DDD3]" : ""} ${
                  index % 2 !== 0
                    ? "sm:border-r-0 lg:border-r"
                    : "sm:border-r border-[#E2DDD3]"
                }`}
              >
                <div>
                  {/* Step Number */}
                  <span className="text-xs font-mono font-semibold text-[#0A6660] block mb-4">
                    {step.number}
                  </span>

                  {/* Step Title */}
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-[#555555] text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
