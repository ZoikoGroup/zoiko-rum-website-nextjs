"use client";

import React, { useState } from "react";
import Image from "next/image";

interface StageItem {
  step: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  inDirectPath: boolean;
}

const STAGES: StageItem[] = [
  {
    step: "01",
    title: "Intake",
    description: "Case opened with safe category and linked records.",
    imageSrc: "/images/dis/24.png",
    imageAlt: "Team members opening and categorizing a case during intake",
    inDirectPath: true,
  },
  {
    step: "02",
    title: "Evidence requests",
    description:
      "Parties respond with references first, uploads only where required.",
    imageSrc: "/images/dis/25.png",
    imageAlt: "Document review and evidence collection phase",
    inDirectPath: true,
  },
  {
    step: "03",
    title: "Review",
    description: "An authorized reviewer evaluates the record.",
    imageSrc: "/images/dis/11.png",
    imageAlt: "Authorized reviewer evaluating case evidence on laptop",
    inDirectPath: true,
  },
  {
    step: "04",
    title: "Direct resolution",
    description: "Parties agree through the governed workflow.",
    imageSrc: "/images/dis/12.png",
    imageAlt: "Direct resolution discussion between parties",
    inDirectPath: true,
  },
  {
    step: "05",
    title: "Assisted resolution",
    description: "Mediation or another approved process, where supported.",
    imageSrc: "/images/dis/13.png",
    imageAlt: "Assisted resolution session with mediator",
    inDirectPath: true,
  },
  {
    step: "06",
    title: "Outcome & updates",
    description: "Authorized outcome; payment and records update downstream.",
    imageSrc: "/images/dis/14.png",
    imageAlt: "Final outcome recording and downstream records update",
    inDirectPath: true,
  },
];

export default function DisputeProcessStages() {
  const [activePath, setActivePath] = useState<"direct" | "assisted">("direct");

  return (
    <section
      id="how-the-process-works"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section with Segmented Path Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                HOW THE PROCESS WORKS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[48px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              See the current case state and{" "}
              <span className="text-[#0E5A44]">
                the next accountable action.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-xs text-[#6B7280] font-normal leading-relaxed text-left lg:text-right">
              Only the stages that apply are shown. Switch the example path:
            </p>

            {/* Segmented Switcher Controls */}
            <div className="inline-flex rounded-2xl bg-[#EBE8E0] p-1 border border-black/5">
              <button
                type="button"
                onClick={() => setActivePath("direct")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  activePath === "direct"
                    ? "bg-white text-[#111827] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Direct path
              </button>

              <button
                type="button"
                onClick={() => setActivePath("assisted")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  activePath === "assisted"
                    ? "bg-white text-[#111827] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Assisted path
              </button>
            </div>
          </div>
        </div>

        {/* 6 Stage Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch">
          {STAGES.map((stage) => {
            const isNotInPath =
              activePath === "direct"
                ? !stage.inDirectPath
                : stage.step === "04";

            return (
              <div
                key={stage.step}
                className="bg-white rounded-[24px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between"
              >
                {/* Top Image Box */}
                <div className="relative w-full aspect-[5/3] bg-gray-100 overflow-hidden">
                  <Image
                    src={stage.imageSrc}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16vw"
                    className={`object-cover transition-filter ${
                      isNotInPath ? "grayscale opacity-50" : ""
                    }`}
                  />
                </div>

                {/* Bottom Body Content */}
                <div className="p-4 sm:p-5 flex flex-col gap-2.5 grow">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#0E5A44]">
                      {stage.step}
                    </span>

                    {isNotInPath && (
                      <span className="text-[9px] font-mono font-medium text-[#9CA3AF]">
                        · not in this path
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-sm font-bold ${
                      isNotInPath ? "text-[#9CA3AF]" : "text-[#111827]"
                    }`}
                  >
                    {stage.title}
                  </h3>

                  <p
                    className={`text-xs font-normal leading-relaxed ${
                      isNotInPath ? "text-[#9CA3AF]" : "text-[#6B7280]"
                    }`}
                  >
                    {stage.description}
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
