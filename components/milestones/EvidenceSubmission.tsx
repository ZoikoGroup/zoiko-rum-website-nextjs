"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FileText, Plus, Check } from "lucide-react";

export default function EvidenceSubmission() {
  const [evidenceItems, setEvidenceItems] = useState([
    { title: "Deliverable A - draft", subtitle: "Linked to Deliverable A" },
  ]);
  const [isSimulated, setIsSimulated] = useState(false);

  const handleAddEvidence = () => {
    setEvidenceItems((prev) => [
      ...prev,
      { title: `Deliverable B - draft`, subtitle: "Linked to Deliverable B" },
    ]);
  };

  const handleRemoveEvidence = (index: number) => {
    setEvidenceItems((prev) => prev.filter((_, i) => i !== index));
  };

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
                EVIDENCE & SUBMISSION
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Submit once.{" "}
              <span className="text-[#0A6660] font-semibold">
                Keep it traceable.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Try it: add evidence, simulate a definition change, then submit an
            immutable review target.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Interactive Submission Form Card (bg-[#F7F5F0] outer, bg-white inner fields) */}
          <div className="lg:col-span-7 bg-[#F7F5F0] rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-6">
            {/* Form Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE6DD]">
              <span className="text-sm font-semibold text-[#1A1A1A]">
                Submit for review · MS-02 v3
              </span>
              <button
                onClick={() => setIsSimulated(!isSimulated)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] shadow-sm transition-all"
              >
                Simulate definition change
              </button>
            </div>

            {/* Milestone Field */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#1A1A1A]">
                Milestone
              </label>
              <div className="bg-white rounded-xl p-3.5 border border-[#E6E2D8] text-xs text-[#1A1A1A] shadow-sm">
                MS-02 · Milestone 2 · Deliverable review · v3
              </div>
            </div>

            {/* Submission Summary Field */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#1A1A1A]">
                Submission summary
              </label>
              <textarea
                rows={3}
                placeholder="Plain-language description. Avoid unnecessary sensitive data."
                className="bg-white rounded-xl p-3.5 border border-[#E6E2D8] text-xs text-[#1A1A1A] shadow-sm focus:outline-none focus:border-[#0A6660] resize-none"
              />
            </div>

            {/* Evidence Items Section */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-semibold text-[#1A1A1A]">
                Evidence items
              </label>

              <div className="flex flex-col gap-2">
                {evidenceItems.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 border border-[#E6E2D8] flex items-center justify-between shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#EAF2F0] flex items-center justify-center text-[#0A6660]">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-[#1A1A1A] block">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-[#777777]">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveEvidence(index)}
                      className="text-xs font-medium text-[#DC2626] hover:text-[#B91C1C] transition-colors px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={handleAddEvidence}
                className="inline-flex items-center gap-2 self-start bg-white hover:bg-[#FAF8F5] text-[#1A1A1A] border border-[#E2DDD3] text-xs font-medium px-4 py-2.5 rounded-xl transition-all shadow-sm mt-1"
              >
                <Plus className="w-3.5 h-3.5 text-[#0A6660]" />
                Add evidence (demo)
              </button>

              <span className="text-[11px] text-[#777777] mt-1">
                Allowed types come from configuration — no universal list.
              </span>
            </div>

            {/* Linked Deliverable Field */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#1A1A1A]">
                Linked deliverable
              </label>
              <div className="bg-white rounded-xl p-3.5 border border-[#E6E2D8] text-xs text-[#1A1A1A] shadow-sm">
                Deliverable A · SOW v4
              </div>
            </div>

            {/* Form Footer Action */}
            <div className="flex items-center justify-between pt-4 border-t border-[#EAE6DD]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0A6660]"></span>
                <span className="text-[11px] font-mono text-[#777777]">
                  Draft saved · not visible as submitted
                </span>
              </div>
              <button className="bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-medium px-6 py-3 rounded-xl transition-all shadow-sm">
                Submit for review
              </button>
            </div>
          </div>

          {/* Right Column: Image & Bullet Guardrails */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-neutral-200 border border-[#E6E2D8] shadow-sm w-full">
              <Image
                src="/images/milestone/5.png"
                alt="Evidence submission workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Guardrail Bullets Card */}
            <div className="bg-[#F7F5F0] rounded-3xl p-6 border border-[#E6E2D8] shadow-sm flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#EAF2F0] flex items-center justify-center flex-shrink-0 mt-0.5 text-[#0A6660]">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-xs text-[#333333] leading-relaxed">
                  Drafts never appear as submitted to the buyer.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#EAF2F0] flex items-center justify-center flex-shrink-0 mt-0.5 text-[#0A6660]">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-xs text-[#333333] leading-relaxed">
                  Later evidence creates a new submission version — what was
                  reviewed is never silently replaced.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#EAF2F0] flex items-center justify-center flex-shrink-0 mt-0.5 text-[#0A6660]">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-xs text-[#333333] leading-relaxed">
                  Upload or security failures show explicit partial states — no
                  false &ldquo;submitted.&rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
