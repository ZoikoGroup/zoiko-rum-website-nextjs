"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Layer {
  num: string;
  label: string;
  active?: boolean;
}

// Rendered top to bottom (06 -> 01)
const LAYERS: Layer[] = [
  { num: "06", label: "Evidence" },
  { num: "05", label: "Decision / action state" },
  { num: "04", label: "Authority" },
  { num: "03", label: "Policy context", active: true },
  { num: "02", label: "Scope" },
  { num: "01", label: "Source truth" },
];

function LayerCard({ layer }: { layer: Layer }) {
  return (
    <div
      className={`flex h-[68px] w-full items-center justify-between rounded-[28px] border px-7 ${
        layer.active
          ? "border-[#5EEAD4] bg-gradient-to-br from-[#2F6B66]/80 to-[#3E7C78]/50 shadow-[0_0_50px_#5EEAD440]"
          : "border-[#2DD4BF]/30 bg-[#141F26]/95"
      }`}
    >
      <div className="flex items-center gap-5">
        <span className="font-mono text-xs text-[#5EEAD4]">{layer.num}</span>
        <span className="text-lg font-semibold text-white">{layer.label}</span>
      </div>
      <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
        LAYER
      </span>
    </div>
  );
}

export default function GovernanceHeroSection() {
  return (
    <section className="w-full bg-white p-3 sm:p-4 lg:p-5 antialiased">
      <div className="relative w-full overflow-hidden rounded-[32px] sm:rounded-[44px] lg:rounded-[56px] min-h-[640px] lg:min-h-[820px] bg-[#0B1519]">
        {/* Background Image */}
        <Image
          src="/images/gov/1.png"
          alt="Governance model background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1519]/95 via-[#0F1C22]/85 to-[#1F2E37]/60" />

        {/* Left Content */}
        <div className="relative z-10 flex flex-col px-6 sm:px-10 lg:px-[72px] pt-14 lg:pt-[72px] pb-12 lg:pb-16 lg:max-w-[48%]">
          <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[#5EEAD4] uppercase">
            GOVERNANCE · GOVERNANCE MODEL
          </span>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-[80px] font-semibold text-white leading-[0.98] tracking-[-0.045em]">
            Understand how authority, policy and evidence
            <span className="block text-[#5EEAD4]">come together.</span>
          </h1>

          <p className="mt-8 max-w-[600px] text-base lg:text-lg text-gray-300 leading-[1.75] font-normal">
            ZoikoRum governance should keep source facts, organization
            requirements, accountable authority and engagement evidence
            distinct—so important decisions can be understood in context and
            routed to the system that owns the truth.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/governance"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-4 text-sm sm:text-base font-medium text-[#0B1519]"
            >
              <span>Explore the governance model</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/policy-engine"
              className="inline-flex items-center rounded-xl border border-white/20 px-5 py-4 text-sm sm:text-base font-medium text-white"
            >
              Explore Policy Engine
            </Link>
          </div>
        </div>

        {/* Right Column: stack area + info panel (separate blocks, no overlap) */}
        <div className="relative z-10 flex flex-col gap-8 px-6 pb-6 sm:px-10 lg:absolute lg:inset-y-0 lg:left-[50%] lg:right-0 lg:px-0 lg:pr-[4%] lg:py-12">
          {/* Layer Stack Area */}
          <div className="hidden lg:flex flex-1 items-center justify-center min-h-[380px] pointer-events-none">
            <div
              className="flex w-[78%] max-w-[560px] flex-col gap-5"
              style={{
                transform: "perspective(1400px) rotateX(55deg) rotateZ(-20deg)",
              }}
            >
              {LAYERS.map((layer) => (
                <LayerCard key={layer.num} layer={layer} />
              ))}
            </div>
          </div>

          {/* Info Panel */}
          <div className="rounded-[28px] border border-white/10 bg-[#121D24]/95 px-6 py-6 lg:px-7">
            <div className="flex flex-col font-mono text-[11px] sm:text-xs tracking-[0.15em] text-gray-400 uppercase leading-relaxed">
              <span>LAYER</span>
              <span>03</span>
              <span>·</span>
              <span>POLICY CONTEXT</span>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-[11px] sm:text-xs tracking-[0.15em] text-[#5EEAD4] uppercase leading-relaxed">
              <div className="flex flex-col">
                <span>QUESTION IT ANSWERS</span>
                <span>WHAT REQUIREMENTS APPLY?</span>
              </div>
              <div className="flex flex-col">
                <span>AUTHORITATIVE RELATIONSHIP</span>
                <span>POLICY ENGINE / AUTHORIZED ORGANIZATION POLICY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
