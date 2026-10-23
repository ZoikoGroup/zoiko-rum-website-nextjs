import React from "react";
import Image from "next/image";

interface TimelineEvent {
  timeLabel: string;
  title: string;
  subtitle: string;
  badgeLabel?: string;
  badgeType?: "current" | "expired" | "pending";
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    timeLabel: "[t1]",
    title: "Credential checked",
    subtitle: "[Credential type] · [Jurisdiction A] · valid until [date]",
    badgeLabel: "Current",
    badgeType: "current",
  },
  {
    timeLabel: "[t2]",
    title: "New jurisdiction added",
    subtitle:
      "[Jurisdiction B] requires its own evaluation — no inherited state",
  },
  {
    timeLabel: "[t3]",
    title: "Credential",
    subtitle:
      "Positive emphasis removed; refresh route opened for the professional",
    badgeLabel: "Expired",
    badgeType: "expired",
  },
  {
    timeLabel: "[t4]",
    title: "Source unavailable",
    subtitle: "Not treated as verified or failed — shown as unavailable",
    badgeLabel: "Pending",
    badgeType: "pending",
  },
  {
    timeLabel: "[t5]",
    title: "Re-verified",
    subtitle: "New version supersedes the old; history retained",
    badgeLabel: "Current",
    badgeType: "current",
  },
] as const;

export default function Currentness() {
  return (
    <section
      id="currentness"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CURRENTNESS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Verification can change when{" "}
              <span className="text-[#0E5A44]">
                the underlying facts change.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Credentials can expire, sources can become unavailable, and a change
            in service, jurisdiction or relationship can make an earlier state
            stale — visibly, never silently.
          </p>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Image with Rounded Corners */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] lg:aspect-[1/1] rounded-[32px] overflow-hidden border border-black/10 shadow-md bg-gray-100">
            <Image
              src="/images/prof/5.png"
              alt="Team members discussing verification and records in an office"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Right Column: Connected Timeline Stem */}
          <div className="lg:col-span-7 flex flex-col pt-2">
            <div className="relative flex flex-col gap-8">
              {/* Continuous Vertical Line Passing Through Circles */}
              <div className="absolute left-[65px] top-2.5 bottom-2.5 w-[1px] bg-[#D1C9BF] z-0" />

              {TIMELINE_EVENTS.map((event, index) => (
                <div
                  key={index}
                  className="relative z-10 flex items-start gap-4"
                >
                  {/* Timestamp Tag [t1] - [t5] */}
                  <span className="w-10 text-xs font-mono text-[#9CA3AF] shrink-0 pt-0.5">
                    {event.timeLabel}
                  </span>

                  {/* Hollow Green Circle Directly Over The Vertical Line */}
                  <div className="w-5 h-5 rounded-full border-2 border-[#0E5A44] bg-[#F7F5F0] shrink-0 flex items-center justify-center mt-0.5" />

                  {/* Right Content Block */}
                  <div className="flex flex-col pl-2">
                    <div className="flex items-center gap-2.5 mb-1">
                      <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                        {event.title}
                      </h3>

                      {/* Status Badges */}
                      {event.badgeType === "current" && (
                        <span className="bg-[#E1EDE8] text-[#0E5A44] text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-black/5">
                          {event.badgeLabel}
                        </span>
                      )}
                      {event.badgeType === "expired" && (
                        <span className="bg-[#F5ECE0] text-[#855B14] text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-black/5">
                          {event.badgeLabel}
                        </span>
                      )}
                      {event.badgeType === "pending" && (
                        <span className="bg-[#E5E7EB] text-[#4B5563] text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-black/5">
                          {event.badgeLabel}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                      {event.subtitle}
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
