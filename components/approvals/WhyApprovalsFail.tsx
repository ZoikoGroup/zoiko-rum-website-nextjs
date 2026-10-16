"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export default function WhyApprovalsFail() {
  const [activeTab, setActiveTab] = useState<"scattered" | "zoikorum">(
    "scattered",
  );

  const failurePoints = [
    {
      title: "Authority implied by job title",
      description: "A title isn't proof of decision authority.",
    },
    {
      title: "No link to the version decided",
      description: "A changed contract can quietly inherit a stale approval.",
    },
    {
      title: "Context lives somewhere else",
      description:
        "Approvers reconstruct what changed from threads and attachments.",
    },
    {
      title: "Silence becomes a decision",
      description: "Timers and reminders turn into unofficial bypasses.",
    },
  ];

  const floatingBadges = [
    {
      title: "Re: Re: FW: OK to sign?",
      subtitle: '"Looks fine to me I think"',
      position: "top-6 left-6",
    },
    {
      title: "approvals_tracker_v7_FINAL",
      subtitle: "Row 14 · status unclear",
      position: "top-16 right-6",
    },
    {
      title: 'Chat · "who signs this one?"',
      subtitle: "3 unread replies",
      position: "top-1/2 left-8 -translate-y-1/2",
    },
    {
      title: "Contract_v3 (or v4?).pdf",
      subtitle: "Attached twice, edited once",
      position: "bottom-20 right-8",
    },
    {
      title: "Reminder: approval needed",
      subtitle: "Sent to the wrong approver",
      position: "bottom-6 left-12",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Heading & Failure List */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                WHY APPROVALS FAIL
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-left tracking-tight leading-[1.08] mb-12">
              Approvals scattered across email{" "}
              <span className="text-[#0A6660] block">create uncertainty.</span>
            </h1>

            {/* Failure Points List */}
            <div className="flex flex-col border-t border-[#E6E2D8]">
              {failurePoints.map((point, index) => (
                <div
                  key={index}
                  className="py-5 border-b border-[#E6E2D8] flex items-start gap-4"
                >
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[#DC2626]">
                    <X className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A] mb-1">
                      {point.title}
                    </span>
                    <span className="text-xs text-[#555555] leading-relaxed">
                      {point.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Tab & Image with Floating Badges */}
          <div className="lg:col-span-7 flex flex-col items-end gap-6 w-full">
            {/* Top Switcher Tabs */}
            <div className="bg-[#EAE6DD]/70 p-1 rounded-2xl border border-[#E6E2D8] inline-flex items-center gap-1 self-start sm:self-auto">
              <button
                onClick={() => setActiveTab("scattered")}
                className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === "scattered"
                    ? "bg-white text-[#1A1A1A] shadow-sm"
                    : "text-[#6B7280] hover:text-[#1A1A1A]"
                }`}
              >
                Scattered approvals
              </button>
              <button
                onClick={() => setActiveTab("zoikorum")}
                className={`px-5 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "zoikorum"
                    ? "bg-white text-[#1A1A1A] shadow-sm"
                    : "text-[#6B7280] hover:text-[#1A1A1A]"
                }`}
              >
                With ZoikoRum
              </button>
            </div>

            {/* Image Container with Scattered Badges Overlay */}
            <div className="relative w-full rounded-3xl overflow-hidden aspect-[16/11] sm:aspect-[16/10] bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/app/10.png"
                alt="Approvals scattered across email"
                fill
                className="object-cover"
              />

              {/* Floating Uncertainty Badges */}
              {floatingBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className={`absolute ${badge.position} z-10 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-lg border border-white/60 max-w-[220px] sm:max-w-[260px] hidden sm:flex flex-col gap-0.5`}
                >
                  <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                    {badge.title}
                  </span>
                  <span className="text-[11px] text-[#777777]">
                    {badge.subtitle}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
