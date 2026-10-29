"use client";

import React from "react";
import Image from "next/image";
import { Check, Lock } from "lucide-react";

const DISABLED_FEATURES = [
  "Environment clearly identified — no implied sandbox",
  "Secrets never stored in URLs, logs or analytics",
  "Server-side entitlement only",
  "Synthetic payload defaults",
  "Explicit confirmation for mutating actions",
  "Never synthesizes a successful response",
] as const;

export default function EndpointInspectorSection() {
  return (
    <section
      id="test-delivery-endpoint-inspector"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Full Card Container */}
        <div className="bg-white rounded-[32px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Side: Image Container with Rounded Left Corners */}
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[480px] w-full bg-gray-900">
            <Image
              src="/images/webhooks/8.png"
              alt="Desk workspace representing disabled test delivery tool"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />

            {/* Top Floating Badge */}
            <div className="absolute top-6 left-6 z-10 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-white/80" />
              <span className="text-[11px] font-mono font-medium text-white tracking-wide">
                Not available in this release
              </span>
            </div>
          </div>

          {/* Right Side: Content Details */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            {/* Header & Description */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#0E5A44] uppercase">
                  TEST DELIVERY / ENDPOINT INSPECTOR
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] leading-[1.12]">
                Disabled by default{" "}
                <span className="text-[#0E5A44]">
                  — and that&apos;s deliberate.
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed pt-1">
                An interactive test-delivery tool appears only after Product,
                Security and webhook owners approve a secure execution contract.
                The documentation stays fully useful without it.
              </p>
            </div>

            {/* Disabled Form Input Mockup Box */}
            <div className="bg-[#FAF9F6] border border-black/10 rounded-2xl p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#9CA3AF]">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>[Endpoint URL — disabled]</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#9CA3AF]">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>[Event — disabled]</span>
              </div>
            </div>

            {/* Checklist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
              {DISABLED_FEATURES.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E1EDE8] text-[#0E5A44] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="text-xs text-[#4B5563] font-normal leading-tight">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
