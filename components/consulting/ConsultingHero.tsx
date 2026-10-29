import React from "react";
import Image from "next/image";
import Link from "next/link";

interface StrategyOption {
  tag: string;
  label: string;
  active?: boolean;
}

const STRATEGY_OPTIONS: StrategyOption[] = [
  { tag: "STRATEGY", label: "Set or revisit direction" },
  { tag: "OPERATIONS", label: "Improve how work operates", active: true },
  { tag: "TRANSFORMATION", label: "Plan and govern change" },
  { tag: "RESEARCH", label: "Understand a market or question" },
  { tag: "PMO", label: "Coordinate a program" },
  { tag: "NOT SURE", label: "I'm not sure yet" },
] as const;

export default function ConsultingHero() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, Description & Primary Actions */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {/* Section Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CONSULTING
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Consulting expertise for complex{" "}
              <span className="text-[#0E5A44]">
                business decisions and delivery.
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed mb-8">
              Find independent consultants and consulting firms for supported
              strategy, operations, transformation, research and
              program-management needs — then move into clearer proposals,
              scope, approvals, milestones and engagement records.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="/find-professionals?category=consulting"
                className="inline-flex items-center justify-center gap-2 bg-[#0E5A44] hover:bg-[#0B4836] text-white text-xs sm:text-[13px] font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
              >
                <span>Find Consulting Professionals</span>
                <span>→</span>
              </Link>

              <Link
                href="/post-a-requirement?category=consulting"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#111827] border border-black/10 text-xs sm:text-[13px] font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
              >
                Post a Consulting Requirement
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Interactive Workspace Display Card */}
          <div className="lg:col-span-7">
            <div className="relative w-full rounded-[36px] overflow-hidden min-h-[580px] sm:min-h-[620px] p-6 sm:p-8 border border-black/10 bg-gray-900 flex flex-col justify-between shadow-xl">
              {/* Background Workspace Image */}
              <Image
                src="/images/cons/1.png"
                alt="Consultant working at modern desk environment"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                priority
              />

              {/* Dark Ambient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/60" />

              {/* Top Bar Floating Pill Badge */}
              <div className="relative z-10 self-start">
                <div className="inline-flex items-center gap-2 bg-[#0F151B99] backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
                  <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                    WORKSHOP · START WITH THE QUESTION
                  </span>
                </div>
              </div>

              {/* Mid/Bottom Interactive Layout Overlay */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end mt-auto pt-12">
                {/* Framing Question Dark Box */}
                <div className="sm:col-span-7 bg-[#0F151BDB] backdrop-blur-md rounded-[28px] p-6 border border-white/15 flex flex-col justify-between gap-6 shadow-2xl">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#9ED6CF] uppercase tracking-widest block mb-2">
                      FRAMING QUESTION · OPERATIONS
                    </span>
                    <p className="text-sm sm:text-base font-bold text-white leading-snug mb-3">
                      “Which process, operating model or organizational workflow
                      needs review?”
                    </p>
                    <p className="text-[11px] font-mono text-gray-400">
                      Route:{" "}
                      <span className="text-white font-semibold">
                        Operations
                      </span>
                    </p>
                  </div>

                  <Link
                    href="/find-professionals?sub=operations"
                    className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs font-bold px-5 py-3 rounded-xl transition-colors shadow-xs w-full sm:w-auto self-start"
                  >
                    Browse operations consultants
                  </Link>
                </div>

                {/* Vertical Strategy Options List */}
                <div className="sm:col-span-5 flex flex-col gap-2">
                  {STRATEGY_OPTIONS.map((option) => (
                    <div
                      key={option.tag}
                      className={`rounded-2xl p-3 sm:p-3.5 transition-all border flex flex-col justify-center ${
                        option.active
                          ? "bg-white border-[#0E5A44] shadow-lg ring-1 ring-[#0E5A44]"
                          : "bg-[#FBF6E9] backdrop-blur-md border-black/5 hover:bg-white"
                      }`}
                    >
                      <span className="text-[9px] font-mono font-bold text-[#0A6660] uppercase tracking-widest">
                        {option.tag}
                      </span>
                      <span className="text-xs font-bold text-[#111827] leading-tight">
                        {option.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
