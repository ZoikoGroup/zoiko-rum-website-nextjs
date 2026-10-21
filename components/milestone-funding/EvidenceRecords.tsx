import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface TimelineEvent {
  timeKey: string;
  title: string;
  description: string;
  badge?: {
    label: string;
    variant: "neutral" | "success" | "warning";
  };
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    timeKey: "[t1]",
    title: "Funding requirement resolved",
    description: "M2 · v1 · SOW v3 · policy reference",
  },
  {
    timeKey: "[t2]",
    title: "Approval granted",
    description: "Budget owner · Approval Workflows · v1",
  },
  {
    timeKey: "[t3]",
    title: "Funding initiated",
    description: "Idempotent operation · opaque reference",
    badge: {
      label: "Operation created",
      variant: "neutral",
    },
  },
  {
    timeKey: "[t4]",
    title: "Funding confirmed",
    description: "Provider webhook · reconciled",
    badge: {
      label: "Source-confirmed",
      variant: "success",
    },
  },
  {
    timeKey: "[t5]",
    title: "Milestone changed to v2",
    description: "Historical funding preserved · adjustment routed",
    badge: {
      label: "Review required",
      variant: "warning",
    },
  },
] as const;

export default function EvidenceRecords(): React.JSX.Element {
  return (
    <section
      id="records"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                EVIDENCE & RECORDS
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight">
              Important funding events{" "}
              <span className="text-[#0E5A44]">remain explainable later.</span>
            </h2>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors pb-2"
          >
            <span>Records & Exports</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44]" />
          </a>
        </div>

        {/* Content Section: Left Image, Right Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Container */}
          <div className="lg:col-span-6 relative w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-200">
              <Image
                src="/images/fund/17.png"
                alt="Modern meeting room office architecture"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Timeline Events */}
          <div className="lg:col-span-6 relative pl-4 sm:pl-8">
            {/* Timeline Vertical Line */}
            <div className="absolute left-[139px] sm:left-[97.5px] top-4 bottom-4 w-[2px] bg-[#D3CCBF]" />

            <div className="flex flex-col gap-8 relative">
              {TIMELINE_EVENTS.map((event, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 sm:gap-6 group"
                >
                  {/* Time Tag */}
                  <span className="text-xs font-mono font-medium text-[#9CA3AF] w-8 shrink-0 pt-0.5">
                    {event.timeKey}
                  </span>

                  {/* Timeline Circle Node */}
                  <div className="relative z-10 w-5 h-5 rounded-full border-2 border-[#0E5A44] bg-[#F7F5F0] shrink-0 mt-0.5" />

                  {/* Content & Optional Badges */}
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <span className="text-base sm:text-lg font-bold text-[#111827] leading-snug">
                        {event.title}
                      </span>

                      {event.badge && (
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                            event.badge.variant === "neutral"
                              ? "bg-[#EFECE6] text-[#4B5563] border-black/5"
                              : event.badge.variant === "success"
                                ? "bg-[#E1EDE8] text-[#0E5A44] border-[#0E5A44]/20"
                                : "bg-[#F5ECE0] text-[#855B14] border-[#EAD3B9]"
                          }`}
                        >
                          {event.badge.label}
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-[#6B7280] font-normal">
                      {event.description}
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
