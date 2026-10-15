'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function MilestoneAcceptanceContext() {
  const [comment, setComment] = useState('');

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                REVIEW & ACCEPTANCE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              The right person,{' '}
              <span className="text-[#0A6660] font-semibold">
                the right version.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Decide on the example. A stale review target disables acceptance.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Review & Acceptance Form Card (bg-white inner) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-6">
            {/* Form Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE6DD]">
              <span className="text-sm font-semibold text-[#1A1A1A]">
                Review · MS-02 v3 · submission v2 · SOW v4
              </span>
              <button
                className="px-4 py-2 rounded-xl text-xs font-medium bg-[#FFFFFF] hover:bg-[#EFECE6] text-[#1A1A1A] border border-[#E2DDD3] shadow-sm transition-all"
              >
                Simulate definition change
              </button>
            </div>

            {/* Grid of Info Panels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Evidence Summary */}
              <div className="bg-[#FFFFFF] rounded-2xl p-4 border border-[#E6E2D8] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase block mb-1">
                    EVIDENCE SUMMARY
                  </span>
                  <p className="text-xs text-[#333333] leading-relaxed">
                    3 items · descriptions, timestamps and visibility shown for each.
                  </p>
                </div>
              </div>

              {/* Acceptance Context */}
              <div className="bg-[#FFFFFF] rounded-2xl p-4 border border-[#E6E2D8] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase block mb-1">
                    ACCEPTANCE CONTEXT
                  </span>
                  <p className="text-xs text-[#333333] leading-relaxed">
                    Criteria reference from SOW v4 · no unresolved warnings. No pass score is invented.
                  </p>
                </div>
              </div>

              {/* Authority */}
              <div className="bg-[#FFFFFF] rounded-2xl p-4 border border-[#E6E2D8] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase block mb-1">
                    AUTHORITY
                  </span>
                  <p className="text-xs text-[#333333] leading-relaxed">
                    Finance Lead · acceptance authority for MS-02 under the engagement configuration.
                  </p>
                </div>
              </div>

              {/* Pre-Action Check */}
              <div className="bg-[#FFFFFF] rounded-2xl p-4 border border-[#E6E2D8] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] text-[#777777] tracking-widest uppercase block mb-1">
                    PRE-ACTION CHECK
                  </span>
                  <p className="text-xs text-[#333333] leading-relaxed">
                    Version, authority, hold/dispute and policy state revalidated before recording.
                  </p>
                </div>
              </div>
            </div>

            {/* Comment Field */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#1A1A1A]">
                Comment <span className="text-[#777777] font-normal">(required to request changes)</span>
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Structured reason and comment, as policy requires."
                className="bg-[#FFFFFF] rounded-xl p-3.5 border border-[#E6E2D8] text-xs text-[#1A1A1A] shadow-sm focus:outline-none focus:border-[#0A6660] resize-none"
              />
            </div>

            {/* Form Footer Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#EAE6DD]">
              <button className="bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-6 py-3 rounded-xl transition-all shadow-sm">
                Accept submission v2
              </button>
              <button className="bg-[#FFFFFF] hover:bg-[#EFECE6] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-6 py-3 rounded-xl transition-all shadow-sm">
                Request changes
              </button>
            </div>
          </div>

          {/* Right Column: Image & Relevant Actions Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-neutral-200 border border-[#E6E2D8] shadow-sm w-full">
              <Image
                src="/images/milestone/6.png"
                alt="Review and acceptance workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Relevant Actions Note Card */}
            <div className="bg-white rounded-3xl p-6 border border-[#E6E2D8] shadow-sm flex flex-col gap-2">
              <span className="font-mono text-[10px] text-[#0A6660] tracking-widest uppercase block">
                ONLY RELEVANT ACTIONS
              </span>
              <p className="text-xs text-[#333333] leading-relaxed">
                Accept and Request changes — other outcomes appear only when configured.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}