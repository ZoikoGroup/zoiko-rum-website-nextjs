import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TraceabilityItem {
  tag: string;
  title: string;
  description: string;
}

const TRACEABILITY_ITEMS: TraceabilityItem[] = [
  {
    tag: "Actor",
    title: "Who performed the action",
    description: "Role-attributed — where implemented.",
  },
  {
    tag: "Target",
    title: "What it changed",
    description: "Object and version affected.",
  },
  {
    tag: "Time",
    title: "When it happened",
    description: "Recorded with the action.",
  },
  {
    tag: "Context",
    title: "Source context",
    description: "The workflow or authority that produced it.",
  },
  {
    tag: "Evidence",
    title: "Permissioned evidence path",
    description:
      "Records & Exports and Audit — Security Overview never publishes raw internal logs.",
  },
] as const;

export default function AdministrativeTraceability() {
  return (
    <section
      id="administrative-traceability"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                ADMINISTRATIVE TRACEABILITY
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Important administrative actions{" "}
              <span className="text-[#0E5A44]">should remain explainable.</span>
            </h2>
          </div>

          <Link
            href="/records-exports"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors font-mono self-start sm:self-auto"
          >
            <span>Records & Exports</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44]" />
          </Link>
        </div>

        {/* Content Grid: Left Image, Right Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image Box */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-lg border border-black/10 bg-gray-900">
              <Image
                src="/images/sec/11.png"
                alt="Professional working on laptop in modern blue interior"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Timeline List */}
          <div className="lg:col-span-7 flex flex-col relative">
            {/* Vertical Connecting Line */}
            <div className="absolute left-[88px] sm:left-[123px] top-4 bottom-4 w-[1.5px] bg-[#0E5A44]/20 hidden sm:block" />

            <div className="flex flex-col gap-8 sm:gap-10">
              {TRACEABILITY_ITEMS.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 relative"
                >
                  {/* Tag Label Column */}
                  <span className="w-20 text-[11px] font-mono font-semibold text-[#6B7280] uppercase tracking-wider shrink-0 pt-0.5">
                    {item.tag}
                  </span>

                  {/* Circle Node Icon */}
                  <div className="w-6 h-6 rounded-full border-2 border-[#0E5A44] bg-[#F7F5F0] flex items-center justify-center shrink-0 relative z-10 hidden sm:flex">
                  </div>

                  {/* Item Content */}
                  <div className="flex flex-col">
                    <h3 className="text-base font-bold text-[#111827] leading-snug mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
