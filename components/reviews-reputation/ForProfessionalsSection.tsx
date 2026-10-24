"use client";

import React from "react";
import Image from "next/image";

export default function ForProfessionalsSection() {
  return (
    <section
      id="for-professionals"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Image Container with Half-Overlapping Floating Example Card */}
        <div className="lg:col-span-6 relative pr-8 sm:pr-12 pb-12 lg:pb-0">
          {/* Main Context Image Box */}
          <div className="relative w-full aspect-[5/5] max-w-[480px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
            <Image
              src="/images/rev/6.png"
              alt="Professionals reviewing reputation metrics and public feedback"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Floating Example Card — Half Overlapping Image (Bottom Right) */}
          <div className="absolute bottom-5 right-0 sm:right-4 w-[280px] sm:w-[320px] bg-white rounded-[24px] p-5 sm:p-6 border border-black/10 shadow-2xl z-10 flex flex-col gap-4">
            {/* Card Header Tag */}
            <span className="text-[9.5px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
              YOUR REPUTATION · EXAMPLE
            </span>

            {/* Item 1: Public Summary */}
            <div className="flex flex-col gap-1 pb-3 border-b border-black/10">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-[#111827]">
                  Public summary
                </h4>
                <span className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5">
                  Current
                </span>
              </div>
              <p className="text-[10.5px] font-mono text-[#6B7280]">
                [Value] · [n] reviews · method v[n]
              </p>
            </div>

            {/* Item 2: One Review */}
            <div className="flex flex-col gap-1 pb-3 border-b border-black/10">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-[#111827]">One review</h4>
                <span className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FAF3E8] text-[#855B14] border border-black/5">
                  Under review
                </span>
              </div>
              <p className="text-[10.5px] font-mono text-[#6B7280] leading-tight">
                Moderation in progress · reviewer identity private
              </p>
            </div>

            {/* Item 3: Your Options */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-[#111827]">
                  Your options
                </h4>
                <span className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-gray-100 text-[#4B5563] border border-black/10">
                  Source routes
                </span>
              </div>
              <p className="text-[10.5px] font-mono text-[#6B7280]">
                Respond · request correction · contest
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Section Header & 3 Policy Boundary Cards */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          {/* Section Header */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                FOR PROFESSIONALS &amp; FIRMS
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Understand what <br />
              buyers can see <br />
              <span className="text-[#0E5A44]">— and where</span> <br />
              <span className="text-[#0E5A44]">you can act.</span>
            </h2>
          </div>

          {/* Top 2 Cards Row: YOU SEE vs YOU NEVER SEE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* YOU SEE Card (Light Green Tint) */}
            <div className="bg-[#E8F2EE] rounded-[24px] p-5 sm:p-6 border border-[#0E5A44]/20 flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                YOU SEE
              </span>
              <p className="text-xs text-[#111827] leading-relaxed font-normal">
                Your public-facing summary, review states and available next
                actions.
              </p>
            </div>

            {/* YOU NEVER SEE Card (White) */}
            <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                YOU NEVER SEE
              </span>
              <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                Private reviewer identity, confidential engagement evidence or
                internal moderation logic.
              </p>
            </div>
          </div>

          {/* Bottom Card: NO REMOVAL PROMISE */}
          <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
              NO REMOVAL PROMISE
            </span>
            <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
              Only the correction, contest or moderation routes the
              authoritative policy provides — never a promised outcome.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
