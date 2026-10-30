"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface GovernanceLayer {
  number: string;
  id: string;
  title: string;
  description: string;
  distinctWarning: string;
  imageAlt: string;
}

const GOVERNANCE_LAYERS: GovernanceLayer[] = [
  {
    number: "01",
    id: "marketplace-baseline",
    title: "Marketplace baseline",
    description:
      "Core access and platform verification criteria across all platform interactions.",
    distinctWarning: "MUST STAY DISTINCT FROM CUSTOM ORGANIZATION POLICIES.",
    imageAlt:
      "Compliance specialist reviewing marketplace baseline requirements",
  },
  {
    number: "02",
    id: "organization-policy",
    title: "Organization policy",
    description:
      "Additional organization-specific requirements where supported.",
    distinctWarning:
      "MUST STAY DISTINCT FROM A UNIVERSAL ZOIKORUM REQUIREMENT.",
    imageAlt:
      "Professional analyzing organization policy requirements on workstation",
  },
  {
    number: "03",
    id: "engagement-controls",
    title: "Engagement controls",
    description:
      "Scoped rules, limits, and operational boundaries set for specific projects.",
    distinctWarning: "MUST STAY DISTINCT FROM GLOBAL PLATFORM PERMISSIONS.",
    imageAlt:
      "Operations lead managing engagement controls and project boundaries",
  },
  {
    number: "04",
    id: "professional-truth",
    title: "Professional truth",
    description:
      "Source-verified credentials, licenses, and verified history records.",
    distinctWarning: "MUST STAY DISTINCT FROM COMMERCIAL CONTRACT TERMS.",
    imageAlt: "Executive verifying professional credentials and licenses",
  },
  {
    number: "05",
    id: "legal-jurisdiction-context",
    title: "Legal / jurisdiction context",
    description:
      "Regional legal constraints, tax mandates, and compliance boundaries.",
    distinctWarning: "MUST STAY DISTINCT FROM OPERATIONAL STATE SETTINGS.",
    imageAlt: "Legal advisor evaluating jurisdictional compliance requirements",
  },
  {
    number: "06",
    id: "operational-state",
    title: "Operational state",
    description:
      "Real-time execution status, deliverable milestones, and active workflows.",
    distinctWarning: "MUST STAY DISTINCT FROM IMMUTABLE AUDIT RECORDS.",
    imageAlt: "Team observing real-time operational status dashboards",
  },
  {
    number: "07",
    id: "evidence-audit",
    title: "Evidence / audit",
    description:
      "Immutable trail of verifiable records, signatures, and export logs.",
    distinctWarning: "MUST STAY DISTINCT FROM INFORMAL COMMUNICATION LOGS.",
    imageAlt: "Auditor inspecting immutable evidence and system audit logs",
  },
];

export default function GovernanceLayersSection() {
  const [activeLayerId, setActiveLayerId] = useState<string>(
    "organization-policy",
  );

  const activeLayer =
    GOVERNANCE_LAYERS.find((layer) => layer.id === activeLayerId) ||
    GOVERNANCE_LAYERS[1];

  return (
    <section
      id="governance-layers"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SOURCE TRUTH, POLICY & AUTHORITY
              </span>
            </div>

            <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              A positive state at one layer <br />
              <span className="text-[#0E5A44]">
                never silently satisfies
              </span>{" "}
              <br />
              <span className="text-[#0E5A44]">another.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-sm leading-relaxed lg:text-right">
            A current credential does not by itself mean an enterprise policy is
            satisfied. Select a layer to see what it must stay distinct from.
          </p>
        </div>

        {/* Interactive Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Side: 7 Layer Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {GOVERNANCE_LAYERS.map((layer) => {
              const isActive = activeLayerId === layer.id;

              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between text-left group ${
                    isActive
                      ? "bg-white border-[#0E5A44] shadow-[0_4px_16px_#00000012] ring-1 ring-[#0E5A44]"
                      : "bg-white border-black/10 hover:bg-white hover:border-black/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-bold px-2 py-1 rounded-md transition-colors ${
                        isActive
                          ? "bg-[#0E5A44] text-white"
                          : "bg-black/5 text-[#4B5563] group-hover:bg-black/10"
                      }`}
                    >
                      {layer.number}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold transition-colors ${
                        isActive
                          ? "text-[#111827]"
                          : "text-[#4B5563] group-hover:text-[#111827]"
                      }`}
                    >
                      {layer.title}
                    </span>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      isActive
                        ? "text-[#0E5A44] translate-x-0.5"
                        : "text-gray-400 group-hover:translate-x-1"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Side: Active Layer Details Card */}
          <div className="lg:col-span-7 bg-white rounded-[32px] border border-black/10 shadow-[0_4px_20px_#0000001A] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[440px]">
            {/* Image Column */}
            <div className="md:col-span-6 relative min-h-[260px] md:min-h-full bg-gray-900">
              <Image
                src="/images/gov/19.png"
                alt={activeLayer.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-opacity duration-300"
                priority
              />
            </div>

            {/* Content Details Column */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-8 bg-white">
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">
                  — LAYER {activeLayer.number}
                </span>

                <h3 className="text-xl font-bold text-[#111827] leading-tight">
                  {activeLayer.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                  {activeLayer.description}
                </p>
              </div>

              {/* Distinction Warning Pill */}
              <div className="bg-[#FEF3C7]/80 rounded-2xl p-4 border border-amber-200/80">
                <span className="font-mono text-[10px] font-bold text-[#92400E] tracking-wider uppercase leading-relaxed block">
                  {activeLayer.distinctWarning}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
