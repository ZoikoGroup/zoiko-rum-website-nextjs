import React from "react";
import Image from "next/image";

export default function MilestoneLifecycle() {
  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                MILESTONE LIFECYCLE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Six stages,{" "}
              <span className="text-[#0A6660] font-semibold">
                three perspectives.
              </span>
            </h1>
          </div>

          {/* Perspective Switcher Tabs (Static) */}
          <div className="bg-[#F2EFE9] p-1.5 rounded-2xl border border-[#E6E2D8] inline-flex items-center gap-1 self-start md:self-auto">
            <span className="px-5 py-2 rounded-xl text-xs font-medium bg-white text-[#1A1A1A] shadow-sm">
              Buyer
            </span>
            <span className="px-5 py-2 rounded-xl text-xs font-medium text-[#6B7280]">
              Professional
            </span>
            <span className="px-5 py-2 rounded-xl text-xs font-medium text-[#6B7280]">
              Platform
            </span>
          </div>
        </div>

        {/* 6-Stage Timeline Stepper */}
        <div className="relative mb-12 px-2 sm:px-6">
          {/* Timeline Connecting Line */}
          <div className="absolute top-7 left-10 right-10 h-[1px] bg-[#E2DDD3] z-0 hidden sm:block" />

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 relative z-10">
            {/* Stage 1 */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF2F0] border border-[#C5DFDC] flex flex-col items-center justify-center mb-3">
                <span className="text-xs font-semibold text-[#0A6660]">1</span>
              </div>
              <span className="text-xs font-semibold text-[#6B7280]">
                Define
              </span>
            </div>

            {/* Stage 2 */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF2F0] border border-[#C5DFDC] flex flex-col items-center justify-center mb-3">
                <span className="text-xs font-semibold text-[#0A6660]">2</span>
              </div>
              <span className="text-xs font-semibold text-[#6B7280]">Work</span>
            </div>

            {/* Stage 3 (Active) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#0A6660] border border-[#0A6660] flex flex-col items-center justify-center mb-3 text-white shadow-sm">
                <span className="text-base font-semibold">3</span>
              </div>
              <span className="text-xs font-semibold text-[#1A1A1A]">
                Submit
              </span>
            </div>

            {/* Stage 4 */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-white border border-[#E2DDD3] flex flex-col items-center justify-center mb-3">
                <span className="text-xs font-semibold text-[#555555]">4</span>
              </div>
              <span className="text-xs font-semibold text-[#6B7280]">
                Review
              </span>
            </div>

            {/* Stage 5 */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-white border border-[#E2DDD3] flex flex-col items-center justify-center mb-3">
                <span className="text-xs font-semibold text-[#555555]">5</span>
              </div>
              <span className="text-xs font-semibold text-[#6B7280]">
                Decide
              </span>
            </div>

            {/* Stage 6 */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-white border border-[#E2DDD3] flex flex-col items-center justify-center mb-3">
                <span className="text-xs font-semibold text-[#555555]">6</span>
              </div>
              <span className="text-xs font-semibold text-[#6B7280]">
                Continue
              </span>
            </div>
          </div>
        </div>

        {/* Content Display Box */}
        <div className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Stage Image */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[380px] bg-neutral-200">
            <Image
              src="/images/milestone/3.png"
              alt="Submit Stage"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Stage Description */}
          <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
            {/* Stage Indicator Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1px] bg-[#0A6660]"></span>
              <span className="font-mono text-[11px] text-[#0A6660] tracking-widest uppercase">
                STAGE 03
              </span>
            </div>

            {/* Stage Title */}
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A1A1A] mb-8 pb-6 border-b border-[#E6E2D8]">
              Submit
            </h2>

            {/* Perspective Role Detail */}
            <div>
              <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase block mb-2">
                BUYER
              </span>
              <p className="font-mono text-xs sm:text-sm text-[#333333] tracking-wide leading-relaxed">
                RECEIVE A REVIEW-READY SUBMISSION.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
