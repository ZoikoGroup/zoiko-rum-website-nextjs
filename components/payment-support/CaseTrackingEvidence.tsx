import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface TimelineStep {
  timeCode: string;
  title: string;
  badge?: {
    label: string;
    variant: "default" | "success";
  };
  description: string;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    timeCode: "[t1]",
    title: "Case submitted",
    badge: {
      label: "Submitted",
      variant: "default",
    },
    description: "Release · safe context packet attached",
  },
  {
    timeCode: "[t2]",
    title: "Triaged",
    badge: {
      label: "Owner confirmed",
      variant: "default",
    },
    description: "Routed to Approval Workflows",
  },
  {
    timeCode: "[t3]",
    title: "Approval granted",
    description: "Source event · Budget owner",
  },
  {
    timeCode: "[t4]",
    title: "Release confirmed",
    badge: {
      label: "Source-confirmed",
      variant: "success",
    },
    description: "Payment provider · reconciled with case",
  },
  {
    timeCode: "[t5]",
    title: "Resolved & closed",
    description:
      "Outcome category · source reference · payout may still be processing",
  },
] as const;

export default function CaseTrackingEvidence() {
  return (
    <section
      id="case-tracking"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CASE TRACKING & EVIDENCE
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] max-w-180 font-semibold tracking-tight text-[#111827] leading-[1.1]">
              Keep the outcome connected{" "}
              <span className="text-[#0E5A44]">to the source record.</span>
            </h2>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors pb-2 group"
          >
            <span>Records & Exports</span>
            <ArrowRight className="w-4 h-4 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Content Layout: Left Image, Right Vertical Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Box */}
          <div className="lg:col-span-6 relative w-full">
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-sm border border-black/5 bg-gray-200">
              <Image
                src="/images/pay/21.png"
                alt="Modern corporate workspace representing source record tracking"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Timeline Records */}
          <div className="lg:col-span-6 relative pl-4 sm:pl-8">
            {/* Connecting Vertical Timeline Line */}
            <div className="absolute left-[78px] sm:left-[120px] top-3 bottom-3 w-[1.5px] bg-black/10" />

            <div className="flex flex-col gap-8 relative">
              {TIMELINE_STEPS.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 sm:gap-6 group"
                >
                  {/* Timecode Label */}
                  <span className="text-xs font-mono font-medium text-[#9CA3AF] w-12 sm:w-14 shrink-0 pt-0.5 text-right">
                    {step.timeCode}
                  </span>

                  {/* Timeline Circle Node */}
                  <div className="relative z-10 w-4 h-4 rounded-full border-2 border-[#0E5A44] bg-[#F7F5F0] shrink-0 mt-1" />

                  {/* Content Details */}
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-sm sm:text-base font-bold text-[#111827]">
                        {step.title}
                      </span>
                      {step.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono border ${
                            step.badge.variant === "success"
                              ? "bg-[#E1EDE8] text-[#0E5A44] border-[#C5DED5]"
                              : "bg-black/5 text-[#4B5563] border-black/10"
                          }`}
                        >
                          {step.badge.label}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#6B7280] font-normal leading-relaxed">
                      {step.description}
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
