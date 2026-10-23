"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PreferenceControl {
  id: string;
  title: string;
  source: string;
  scope: string;
  type: "toggle" | "not-applicable";
  defaultEnabled?: boolean;
}

const PREFERENCES: PreferenceControl[] = [
  {
    id: "cookies",
    title: "Cookies & similar technologies",
    source: "Cookie Policy + preference manager",
    scope: "This browser",
    type: "toggle",
    defaultEnabled: true,
  },
  {
    id: "marketing",
    title: "Marketing communications",
    source: "Communication preferences",
    scope: "Email · [channel]",
    type: "toggle",
    defaultEnabled: false,
  },
  {
    id: "dns",
    title: "Do Not Sell/Share (or equivalent)",
    source: "Jurisdiction configuration",
    scope: "Only where legally applicable",
    type: "not-applicable",
  },
  {
    id: "discoverability",
    title: "Profile discoverability",
    source: "Profile product setting",
    scope: "Marketplace visibility — not a privacy right",
    type: "toggle",
    defaultEnabled: true,
  },
  {
    id: "ai-personalization",
    title: "AI personalization",
    source: "Product / AI + Privacy source",
    scope: "Only if a real control exists",
    type: "not-applicable",
  },
] as const;

export default function PreferencesAndChoices() {
  const [region, setRegion] = useState<"A" | "B">("A");
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>({
    cookies: true,
    marketing: false,
    discoverability: true,
  });

  const handleToggle = (id: string) => {
    setToggleStates((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="preferences-and-choices"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                PREFERENCES & CHOICES
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Change the choices <br />
              <span className="text-[#0E5A44]">the current product</span> <br />
              <span className="text-[#0E5A44]">actually supports.</span>
            </h2>
          </div>

          {/* Top Right Controls Description & Region Switcher */}
          <div className="flex flex-col gap-4 max-w-md">
            <p className="text-xs sm:text-sm text-[#6B7280] font-normal leading-relaxed">
              Each control shows its source, scope and current state. A
              preference isn&apos;t automatically the same as exercising every
              legal privacy right.
            </p>

            {/* Region Switcher Pills */}
            <div className="bg-[#F2EFE9] p-1.5 rounded-2xl border border-black/10 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setRegion("A")}
                className={`text-xs font-mono font-medium py-2 px-4 rounded-xl transition-all cursor-pointer flex-1 text-center ${
                  region === "A"
                    ? "bg-white text-[#111827] font-bold shadow-2xs border border-black/10"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Region A (example)
              </button>
              <button
                type="button"
                onClick={() => setRegion("B")}
                className={`text-xs font-mono font-medium py-2 px-4 rounded-xl transition-all cursor-pointer flex-1 text-center ${
                  region === "B"
                    ? "bg-white text-[#111827] font-bold shadow-2xs border border-black/10"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Region B (example)
              </button>
            </div>
          </div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Preferences List */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden divide-y divide-black/10">
            {PREFERENCES.map((pref) => {
              const isEnabled = toggleStates[pref.id] ?? false;

              return (
                <div
                  key={pref.id}
                  className="p-5 sm:p-6 flex items-center justify-between gap-6 hover:bg-[#FCFBF9] transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                      {pref.title}
                    </h3>
                    <p className="text-[10.5px] font-mono text-[#6B7280] leading-normal">
                      Source: {pref.source} · Scope: {pref.scope}
                    </p>
                  </div>

                  {/* Toggle Control or Not Applicable Label */}
                  {pref.type === "toggle" ? (
                    <button
                      type="button"
                      onClick={() => handleToggle(pref.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all cursor-pointer shrink-0 ${
                        isEnabled
                          ? "bg-[#0E5A44] border-[#0E5A44] text-white"
                          : "bg-[#EFECE6] border-black/10 text-[#6B7280]"
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                          isEnabled ? "translate-x-1" : "-translate-x-1"
                        }`}
                      />
                      <span className="text-[11px] font-mono font-bold">
                        {isEnabled ? "On" : "Off"}
                      </span>
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono text-[#9CA3AF] shrink-0">
                      Not applicable here
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Image & "LABELS MATTER" Callout Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Context Image Card */}
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/priv/11.png"
                alt="Individual reviewing preference controls on laptop in open workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Labels Matter Callout Box */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                LABELS MATTER
              </span>
              <p className="text-xs text-[#374151] leading-relaxed font-normal">
                Profile visibility is a product setting — not a substitute for a
                privacy right. Jurisdiction-specific controls appear only where
                the source says they apply.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
