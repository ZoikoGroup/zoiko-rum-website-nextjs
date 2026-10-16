import React from "react";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";

export default function MilestonesAndDeliverables() {
  const evidenceItems = [
    { title: "Deliverable A", version: "v2" },
    { title: "Supporting note", version: "v2" },
    { title: "Reference link", version: "v2" },
  ];

  const features = [
    "Version-aware",
    "Evidence-linked",
    "Authority-aware",
    "Source-connected",
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Typography, CTA Buttons & Feature Bullets */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              MILESTONES & DELIVERABLES
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-left tracking-tight leading-[1.1] mb-6">
            Make delivery stages clear —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              from work in progress to accepted evidence.
            </span>
          </h1>

          {/* Body Paragraph */}
          <p className="text-[#555555] text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
            Structure each delivery stage around the current scope, expected
            evidence, review authority and acceptance record, while keeping
            payment and governance state connected but distinct.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-[#0A6660] hover:bg-[#08524d] text-white text-sm font-medium px-6 py-3.5 rounded-xl transition-all duration-150 shadow-sm"
            >
              See how milestones work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] text-sm font-medium px-6 py-3.5 rounded-xl transition-all duration-150 shadow-sm"
            >
              Explore milestone structure
            </a>
          </div>

          {/* Bullet Tags Row */}
          <div className="flex items-center gap-6 flex-wrap text-xs font-medium text-[#555555]">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0A6660]"></span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Hero Image with Floating Overlay Card */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[1/1] rounded-3xl overflow-hidden shadow-md bg-neutral-200">
            <Image
              src="/images/milestone/1.png"
              alt="Make delivery stages clear"
              fill
              className="object-cover"
              priority
            />

            {/* Floating Evidence Submission Overlay Card */}
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-white/40 max-w-[260px] w-full z-10">
              <span className="font-mono text-[10px] text-[#777777] tracking-wider uppercase block mb-3">
                EVIDENCE · SUBMISSION V2
              </span>

              <div className="flex flex-col gap-3">
                {evidenceItems.map((item, index) => (
                  <div key={index} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-md bg-[#EAF2F0] flex items-center justify-center text-[#0A6660]">
                          <FileText className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-[#1A1A1A]">
                          {item.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#777777]">
                        {item.version}
                      </span>
                    </div>
                    {index < evidenceItems.length - 1 && (
                      <div className="w-full h-[1px] border-b border-dashed border-[#EAE6DD]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
