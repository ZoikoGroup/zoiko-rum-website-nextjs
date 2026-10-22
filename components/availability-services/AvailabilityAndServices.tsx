"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface TabOption {
  id: string;
  title: string;
  subtitle: string;
  watermarkText: string;
  statusBadge: string;
  badgeBg: string;
  dotColor: string;
  statusDescription: string;
}

const TAB_OPTIONS: TabOption[] = [
  {
    id: "now",
    title: "Now",
    subtitle: "declared",
    watermarkText: "NOW",
    statusBadge: "Available now",
    badgeBg: "bg-[#F4F1E8] text-[#111827]",
    dotColor: "bg-[#0E5A44]",
    statusDescription:
      "Open to relevant opportunities now. Start timing is confirmed during the engagement process.",
  },
  {
    id: "from",
    title: "From",
    subtitle: "declared",
    watermarkText: "FROM",
    statusBadge: "Available from [Date]",
    badgeBg: "bg-[#EBF3F0] text-[#0E5A44]",
    dotColor: "bg-[#0E5A44]",
    statusDescription:
      "Open to future engagements starting on or after the declared start date.",
  },
  {
    id: "request",
    title: "Request",
    subtitle: "declared",
    watermarkText: "REQ",
    statusBadge: "By request only",
    badgeBg: "bg-[#F6F4EF] text-[#374151]",
    dotColor: "bg-amber-600",
    statusDescription:
      "Availability is subject to direct scope review and calendar evaluation.",
  },
  {
    id: "stale",
    title: "Stale",
    subtitle: "example",
    watermarkText: "STALE",
    statusBadge: "Status unconfirmed",
    badgeBg: "bg-[#F5ECE0] text-[#855B14]",
    dotColor: "bg-amber-500",
    statusDescription:
      "Availability record requires re-confirmation or status updating by provider.",
  },
] as const;

export default function AvailabilityAndServices() {
  const [activeTabId, setActiveTabId] = useState<string>("now");
  const activeTab =
    TAB_OPTIONS.find((tab) => tab.id === activeTabId) || TAB_OPTIONS[0];

  return (
    <section
      id="availability-services"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Heading, Body Paragraphs, and Action Buttons */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Subtitle Kicker */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              AVAILABILITY & SERVICES
            </span>
          </div>

          {/* Main Display Headline */}
          <h2 className="text-4xl sm:text-[54px] lg:text-[80px] font-bold tracking-tight text-[#111827] leading-[1.05] mb-6">
            Keep your services{" "}
            <span className="bg-gradient-to-b from-[#0A666000] to-[#0A666029] px-2 py-0.5 rounded-lg text-[#111827]">
              clear
            </span>{" "}
            and your availability{" "}
            <span className="text-[#0E5A44]">current.</span>
          </h2>

          {/* Paragraph Explanations */}
          <div className="space-y-4 text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal mb-8 max-w-xl">
            <p>
              Tell buyers what you offer, where and how you work, and whether
              you are open to relevant opportunities now, from a future date, or
              by request.
            </p>
            <p>
              Availability is not a booking guarantee; engagement timing and
              eligibility are confirmed separately.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-[#0E5A44] hover:bg-[#0B4836] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs group"
            >
              <span>Manage services</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#"
              className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#111827] border border-black/15 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
            >
              Update availability
            </a>
          </div>
        </div>

        {/* Right Column: Hero Image Card with Watermark Text, Floating Preview Card & Bottom Tabs */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Main Visual Image Box */}
          <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden bg-gray-900 shadow-xl border border-black/10 flex flex-col justify-between p-6 sm:p-8">
            {/* Background Image */}
            <Image
              src="/images/avail/1.png"
              alt="Workspace with laptop and mouse"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/35" />

            {/* Top Left Watermark Text Overlay */}
            <div className="relative z-10 pointer-events-none select-none">
              <span className="text-6xl sm:text-8xl font-black font-mono tracking-tighter text-white/40 border-text stroke-white">
                {activeTab.watermarkText}
              </span>
            </div>

            {/* Floating Buyer-Facing Preview Card (Bottom-Right) */}
            <div className="relative z-10 ml-auto w-full max-w-[340px] bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-black/10">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-bold text-[#111827]">
                  [Your service title]
                </h4>
                <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[9px] font-bold px-2 py-0.5 rounded-md uppercase font-mono">
                  PREVIEW
                </span>
              </div>

              <span className="text-[11px] text-[#6B7280] block mb-4">
                Buyer-facing preview · example
              </span>

              {/* Dynamic Status Badge */}
              <div
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl ${activeTab.badgeBg} mb-3.5 transition-colors`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full ${activeTab.dotColor} shrink-0`}
                />
                <span className="text-xs font-bold">
                  {activeTab.statusBadge}
                </span>
              </div>

              {/* Dynamic Description */}
              <p className="text-[11px] text-[#4B5563] leading-relaxed mb-4">
                {activeTab.statusDescription}
              </p>

              {/* Action Pills */}
              <div className="flex items-center gap-2">
                <span className="bg-[#F6F4EF] border border-black/5 text-[#374151] text-[10px] font-medium px-2.5 py-1 rounded-lg">
                  Remote · [regions]
                </span>
                <span className="bg-[#F6F4EF] border border-black/5 text-[#374151] text-[10px] font-medium px-2.5 py-1 rounded-lg">
                  Contact for quote
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Tab Switcher Bar */}
          <div className="w-full bg-[#111827] rounded-[24px] p-1.5 grid grid-cols-4 gap-1.5 shadow-md border border-black/10">
            {TAB_OPTIONS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-2xl transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-[#111827] shadow-xs"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold leading-none mb-0.5">
                    {tab.title}
                  </span>
                  <span
                    className={`text-[10px] font-mono leading-none ${isActive ? "text-[#6B7280]" : "text-gray-500"}`}
                  >
                    {tab.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
