"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface LayerItem {
  id: number;
  numberStr: string;
  title: string;
  whatMayChange: string;
  whatPageShows: string;
}

const LAYERS: LayerItem[] = [
  {
    id: 1,
    numberStr: "01",
    title: "Agreement",
    whatMayChange: "FUTURE OBLIGATIONS / EFFECTIVE ENGAGEMENT STATE.",
    whatPageShows:
      "THE AUTHORITATIVE CONTRACT/CHANGE REFERENCE AND EFFECTIVE STATE — NO LEGAL INTERPRETATION BEYOND APPROVED TERMS.",
  },
  {
    id: 2,
    numberStr: "02",
    title: "Work",
    whatMayChange: "DELIVERY STATUS / SCOPE REVISION.",
    whatPageShows: "CURRENT MILESTONE PROGRESS AND SUBMITTED WORK EVIDENCE.",
  },
  {
    id: 3,
    numberStr: "03",
    title: "Funding",
    whatMayChange: "COMMITTED CAPITAL / MILESTONE BALANCE.",
    whatPageShows: "SOURCE-CONFIRMED FUNDING STATUS AND HELD AMOUNTS.",
  },
  {
    id: 4,
    numberStr: "04",
    title: "Release / settlement",
    whatMayChange: "AUTHORIZATION / DISBURSEMENT TIMELINE.",
    whatPageShows: "SETTLEMENT TRANSITION LOGS AND APPROVAL STATUS.",
  },
  {
    id: 5,
    numberStr: "05",
    title: "Professional payout",
    whatMayChange: "EARNED OBLIGATION / PAYOUT ROUTING.",
    whatPageShows: "PAYOUT ELIGIBILITY AND AUTHORIZED DISBURSEMENT RECORDS.",
  },
  {
    id: 6,
    numberStr: "06",
    title: "Refund",
    whatMayChange: "REVERSED AMOUNT / RETURN PATHWAY.",
    whatPageShows: "AUTHORITATIVE REFUND STATUS AND SOURCE RETURN TRAIL.",
  },
  {
    id: 7,
    numberStr: "07",
    title: "Evidence",
    whatMayChange: "AUDIT TRAIL / IMMUTABLE LEDGER ENTRIES.",
    whatPageShows: "CRYPTOGRAPHIC AUDIT REFERENCES AND LOG REPOSITORY.",
  },
] as const;

export default function SevenLayers(): React.JSX.Element {
  const [activeLayerId, setActiveLayerId] = useState<number>(1);
  const currentLayer = LAYERS.find((l) => l.id === activeLayerId) || LAYERS[0];

  return (
    <section
      id="what-changes"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            {/* Subtitle / Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                WHAT CHANGES WHEN AN ENGAGEMENT STOPS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight">
              Seven layers,{" "}
              <span className="text-[#0E5A44]">kept separate.</span>
            </h2>
          </div>

          {/* Right Sub-note */}
          <div className="text-xs text-[#6B7280] font-normal max-w-xs leading-relaxed pb-2">
            Cancellation, release, payout and refund are different things.
            Select a layer.
          </div>
        </div>

        {/* Main Grid: Left Layers Navigation, Right Featured Card over Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Interactive Layer Options */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {LAYERS.map((layer) => {
              const isActive = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl text-left transition-all duration-200 border ${
                    isActive
                      ? "bg-white border-black/15 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-black/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded-xl flex flex-col items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#0E5A44] text-white"
                          : "bg-[#EFECE6] text-[#6B7280]"
                      }`}
                    >
                      <span className="leading-none text-[9px] opacity-75">
                        {layer.numberStr[0]}
                      </span>
                      <span className="leading-none text-[10px]">
                        {layer.numberStr[1]}
                      </span>
                    </div>
                    <span
                      className={`text-sm sm:text-base font-bold ${isActive ? "text-[#111827]" : "text-[#4B5563]"}`}
                    >
                      {layer.title}
                    </span>
                  </div>
                  {isActive && (
                    <ArrowRight className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Image Background with Floating Bottom Glassmorphic Card */}
          <div className="lg:col-span-7 relative w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md border border-black/5 bg-gray-200">
              <Image
                src="/images/refund/9.png"
                alt="Signing an agreement and reviewing legal documents"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              {/* Floating Glassmorphic Bottom Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#FDFBF7]/95 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-lg border border-black/5">
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
                  LAYER {currentLayer.numberStr}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-6">
                  {currentLayer.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-black/10">
                  {/* What May Change */}
                  <div>
                    <span className="text-[9px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-1">
                      WHAT MAY CHANGE
                    </span>
                    <p className="text-xs font-semibold text-[#111827] font-mono leading-relaxed">
                      {currentLayer.whatMayChange}
                    </p>
                  </div>

                  {/* What The Page Shows */}
                  <div>
                    <span className="text-[9px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-1">
                      WHAT THE PAGE SHOWS
                    </span>
                    <p className="text-xs font-semibold text-[#111827] font-mono leading-relaxed">
                      {currentLayer.whatPageShows}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
