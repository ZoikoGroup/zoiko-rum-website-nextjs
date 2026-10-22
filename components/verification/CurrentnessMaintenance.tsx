"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Scenario {
  id: string;
  number: string;
  title: string;
  scenarioCode: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "authoritative-expiry",
    number: "01",
    title: "Credential with authoritative expiry",
    scenarioCode: "SCENARIO 01",
    description:
      "Shows a current-until date (or approved wording) and prompts refresh before or after expiry, as configured.",
    imageSrc: "/images/verify/11.png",
    imageAlt:
      "Professional at desk reviewing credential expiry dates on monitor",
  },
  {
    id: "no-formal-expiry",
    number: "02",
    title: "Evidence with no formal expiry",
    scenarioCode: "SCENARIO 02",
    description:
      "Maintains verified status until re-evaluation policy or material changes trigger a periodic re-verification.",
    imageSrc: "/images/verify/11.png",
    imageAlt: "Evidence document review workspace",
  },
  {
    id: "service-jurisdiction-change",
    number: "03",
    title: "You change services or jurisdiction",
    scenarioCode: "SCENARIO 03",
    description:
      "Evaluates new region or service-specific regulatory prerequisites and flags missing compliance items.",
    imageSrc: "/images/verify/11.png",
    imageAlt: "Global jurisdiction and service mapping workspace",
  },
  {
    id: "material-profile-change",
    number: "04",
    title: "Material profile or entity change",
    scenarioCode: "SCENARIO 04",
    description:
      "Triggers automated audit workflow when legal entity name, tax ID, or corporate structure is modified.",
    imageSrc: "/images/verify/11.png",
    imageAlt: "Corporate entity modification audit screen",
  },
  {
    id: "provider-source-updates",
    number: "05",
    title: "Provider or source updates",
    scenarioCode: "SCENARIO 05",
    description:
      "Syncs state automatically when issuing databases or verification providers publish updated status records.",
    imageSrc: "/images/verify/11.png",
    imageAlt: "Automated data sync and verification pipeline",
  },
  {
    id: "verified-status-stale",
    number: "06",
    title: "Verified status becomes stale",
    scenarioCode: "SCENARIO 06",
    description:
      "Transitions record to stale status once threshold is breached, preventing unverified usage in active workflows.",
    imageSrc: "/images/verify/11.png",
    imageAlt: "Stale status alert dashboard overview",
  },
  {
    id: "remove-service",
    number: "07",
    title: "You remove a service",
    scenarioCode: "SCENARIO 07",
    description:
      "Archives associated verification records safely while retaining audit trail logs according to compliance rules.",
    imageSrc: "/images/verify/11.png",
    imageAlt: "Archiving and compliance record management",
  },
] as const;

export default function CurrentnessMaintenance() {
  const [selectedId, setSelectedId] = useState<string>("authoritative-expiry");
  const activeScenario =
    SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  return (
    <section
      id="currentness-maintenance"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              CURRENTNESS & MAINTENANCE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
            A status that’s no longer current{" "}
            <span className="text-[#0E5A44]">is never shown as current.</span>
          </h2>
        </div>

        {/* Main Grid: Left Vertical Selector, Right Card Preview with Floating Label */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive List of Scenarios */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {SCENARIOS.map((scenario) => {
              const isSelected = scenario.id === selectedId;
              return (
                <button
                  key={scenario.id}
                  onClick={() => setSelectedId(scenario.id)}
                  className={`w-full text-left rounded-2xl px-5 py-4 transition-all duration-200 flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-white text-[#111827] shadow-sm border border-black/5"
                      : "bg-transparent text-[#6B7280] hover:text-[#111827] hover:bg-black/5"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-[11px] font-bold font-mono px-2 py-0.5 rounded-md ${
                        isSelected
                          ? "bg-[#E1EDE8] text-[#0E5A44]"
                          : "bg-black/5 text-[#6B7280]"
                      }`}
                    >
                      {scenario.number}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold">
                      {scenario.title}
                    </span>
                  </div>

                  {isSelected && (
                    <ArrowRight className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Image Card with Floating Info Container */}
          <div className="lg:col-span-7 relative w-full min-h-[440px] sm:min-h-[500px]">
            {/* Main Rounded Image Frame */}
            <div className="absolute inset-0 rounded-[32px] overflow-hidden shadow-md border border-black/5 bg-gray-200">
              <Image
                src={activeScenario.imageSrc}
                alt={activeScenario.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-all duration-500"
              />
            </div>

            {/* Floating Info Overlay Card (Bottom) */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-black/10 z-20">
              <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                {activeScenario.scenarioCode}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#111827] mb-2">
                {activeScenario.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                {activeScenario.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
