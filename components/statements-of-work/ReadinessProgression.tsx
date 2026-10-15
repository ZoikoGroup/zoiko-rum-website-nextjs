"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function ReadinessProgression() {
  const [selectedStates, setSelectedStates] = useState({
    policy: "Ready",
    approval: "Pending",
    contract: "Draft",
    signature: "Pending",
    eligibility: "Current",
  });

  const readinessRows = [
    {
      key: "policy",
      title: "Policy / engagement control",
      options: ["Ready", "Action required", "Stale", "Unavailable"],
      owner: "Policy Engine",
    },
    {
      key: "approval",
      title: "Approval",
      options: ["Not required", "Pending", "Complete", "Stale"],
      owner: "Approval Workflows",
    },
    {
      key: "contract",
      title: "Contract / agreement",
      options: ["Ready", "Draft", "Executed", "Unavailable"],
      owner: "Contracts",
    },
    {
      key: "signature",
      title: "Signature",
      options: ["Not required", "Pending", "Complete", "Unavailable"],
      owner: "Signature / Contracts",
    },
    {
      key: "eligibility",
      title: "Eligibility / trust",
      options: ["Current", "Needs review", "Unavailable"],
      owner: "Trust & Verification",
    },
  ];

  const handleSelect = (key: string, option: string) => {
    setSelectedStates((prev) => ({
      ...prev,
      [key]: option,
    }));
  };

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                READINESS: POLICY, APPROVAL, CONTRACT & SIGNATURE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.1]">
              What is blocking progression{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                — and who owns it.
              </span>
            </h1>
          </div>

          {/* Subtitle / Note */}
          <p className="text-[#555555] text-sm max-w-xs leading-relaxed md:text-right">
            Read-only projections. Set each state to see the overall readiness.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Interactive Table */}
          <div className="lg:col-span-8 bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-6">
            <div className="flex flex-col gap-6">
              {readinessRows.map((row, index) => (
                <div key={row.key} className="flex flex-col gap-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Row Title */}
                    <span className="text-sm font-semibold text-[#1A1A1A] w-48 flex-shrink-0">
                      {row.title}
                    </span>

                    {/* Option Pills */}
                    <div className="flex items-center gap-2 flex-wrap flex-grow">
                      {row.options.map((option) => {
                        const isSelected =
                          selectedStates[
                            row.key as keyof typeof selectedStates
                          ] === option;
                        return (
                          <button
                            key={option}
                            onClick={() => handleSelect(row.key, option)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 border ${
                              isSelected
                                ? "bg-[#111827] text-white border-[#111827]"
                                : "bg-white text-[#555555] border-[#E6E2D8] hover:border-[#111827]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {/* Owner Tag */}
                    <span className="font-mono text-[11px] text-[#777777] uppercase text-right flex-shrink-0">
                      {row.owner}
                    </span>
                  </div>

                  {/* Separator Divider */}
                  {index < readinessRows.length - 1 && (
                    <div className="w-full h-[1px] bg-[#EAE6DD]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Dark Summary Card + Image */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Dark Card */}
            <div className="bg-[#0B0F17] text-white rounded-3xl p-6 shadow-md flex flex-col justify-between">
              <span className="font-mono text-[10px] text-[#88909E] tracking-widest uppercase mb-4 block">
                READINESS · SOW V4
              </span>
              <h3 className="text-2xl font-semibold text-white mb-4">
                3 blockers
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Approval · Pending — Contract / agreement · Draft — Signature ·
                Pending. Each links to its specialist owner; the SOW never
                infers a pass.
              </p>
            </div>

            {/* Image Card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[16/10] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/statement/28.png"
                alt="Readiness overview"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
