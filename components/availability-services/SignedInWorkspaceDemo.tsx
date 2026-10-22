"use client"
import React, { useState } from "react";
import Image from "next/image";

interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  description: string;
  isSelected?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    id: "interim-fpa",
    title: "Interim FP&A support",
    badge: "Published",
    badgeBg: "bg-[#E1EDE8] text-[#0E5A44] border-[#C5DED5]",
    badgeText: "Published",
    description: "Remote · [Region A] · Available now",
    isSelected: true,
  },
  {
    id: "ops-diagnostic",
    title: "Operations diagnostic",
    badge: "Needs update",
    badgeBg: "bg-[#F5ECE0] text-[#855B14] border-[#EAD3B9]",
    badgeText: "Needs update",
    description: "Hybrid · [Region A] + [Region B] · Availability by request",
  },
  {
    id: "data-reporting",
    title: "Data reporting setup",
    badge: "Draft",
    badgeBg: "bg-[#F6F4EF] text-[#6B7280] border-black/10",
    badgeText: "Draft",
    description: "Remote · [Configured markets] · Available from [date]",
  },
] as const;

export default function SignedInWorkspaceDemo() {
  const [selectedServiceId, setSelectedServiceId] =
    useState<string>("interim-fpa");
  const [workMode, setWorkMode] = useState<"remote" | "onsite" | "hybrid">(
    "remote",
  );
  const [isChecked, setIsChecked] = useState<boolean>(true);

  return (
    <section
      id="workspace"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SIGNED-IN WORKSPACE · DEMO
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
              Keep buyer-facing information{" "}
              <span className="text-[#0E5A44]">accurate.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Review your published services, availability and anything that needs
            attention before buyers rely on them. Example data.
          </p>
        </div>

        {/* Workspace Card Container */}
        <div className="bg-[#FCFBF9] rounded-[32px] overflow-hidden border border-black/10 shadow-lg flex flex-col">
          {/* Header Bar (#F6F4EF) */}
          <div className="bg-[#F6F4EF] px-6 sm:px-8 py-4 border-b border-black/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#374151]">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <span className="text-[#6B7280]">Published services</span>{" "}
                <span className="font-bold text-[#111827]">1</span>
              </div>
              <div>
                <span className="text-[#6B7280]">Availability</span>{" "}
                <span className="font-bold text-[#111827]">Available now</span>
              </div>
              <div>
                <span className="text-[#6B7280]">Last confirmed</span>{" "}
                <span className="font-bold text-[#111827]">[date]</span>
              </div>
              <div>
                <span className="text-[#6B7280]">Visibility</span>{" "}
                <span className="font-bold text-[#111827]">
                  Discoverable (some services)
                </span>
              </div>
            </div>

            <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase font-mono">
              ILLUSTRATIVE
            </span>
          </div>

          {/* Main 3-Column Content Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-black/10">
            {/* Left Sidebar (#FCFBF9): Attention & Services List */}
            <div className="lg:col-span-3 bg-[#FCFBF9] p-6 flex flex-col gap-6">
              {/* ATTENTION */}
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-3">
                  ATTENTION
                </span>
                <div className="flex flex-col gap-2.5">
                  <div className="bg-[#F5ECE0] border border-[#EAD3B9] p-3.5 rounded-2xl text-xs">
                    <span className="font-bold text-[#855B14] block mb-1">
                      Operations diagnostic
                    </span>
                    <span className="text-[#855B14] text-[11px] leading-relaxed block">
                      Reconfirm availability before it's shown as current.
                    </span>
                  </div>
                  <div className="bg-[#F5ECE0] border border-[#EAD3B9] p-3.5 rounded-2xl text-xs">
                    <span className="font-bold text-[#855B14] block mb-1">
                      Data reporting setup
                    </span>
                    <span className="text-[#855B14] text-[11px] leading-relaxed block">
                      Needs an approved marketplace mapping.
                    </span>
                  </div>
                </div>
              </div>

              {/* SERVICES */}
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-3">
                  SERVICES
                </span>
                <div className="flex flex-col gap-2.5">
                  {SERVICES.map((service) => {
                    const isSelected = service.id === selectedServiceId;
                    return (
                      <div
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all ${
                          isSelected
                            ? "bg-white border-[#0E5A44] shadow-xs"
                            : "bg-white/60 border-black/10 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-[#111827]">
                            {service.title}
                          </span>
                          <span
                            className={`border text-[9px] font-bold px-2 py-0.5 rounded-full font-mono ${service.badgeBg}`}
                          >
                            {service.badgeText}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#6B7280] block font-mono">
                          {service.description}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Middle Column (White): Service Editor */}
            <div className="lg:col-span-6 bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono block mb-4">
                  SERVICE EDITOR · INTERIM FP&A SUPPORT
                </span>

                {/* Service Title */}
                <div className="mb-4">
                  <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                    Service title
                  </label>
                  <input
                    type="text"
                    defaultValue="Interim FP&A support"
                    className="w-full bg-white border border-black/15 rounded-xl px-4 py-2.5 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#0E5A44]"
                  />
                  <span className="text-[10px] text-[#9CA3AF] block mt-1 font-mono">
                    Professional-authored — must not imply certification or a
                    guarantee.
                  </span>
                </div>

                {/* Primary Taxonomy & Service Geography Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                      Primary taxonomy
                    </label>
                    <input
                      type="text"
                      defaultValue="Finance & Accounting › FP&A"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-2.5 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#0E5A44]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                      Service geography
                    </label>
                    <input
                      type="text"
                      defaultValue="[Region A]"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-2.5 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#0E5A44]"
                    />
                  </div>
                </div>

                {/* Work Mode Toggle Pills */}
                <div className="mb-4">
                  <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                    Work mode
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWorkMode("remote")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                        workMode === "remote"
                          ? "bg-[#111827] text-white"
                          : "bg-[#F6F4EF] border border-black/10 text-[#374151] hover:bg-gray-100"
                      }`}
                    >
                      Remote
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkMode("onsite")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                        workMode === "onsite"
                          ? "bg-[#111827] text-white"
                          : "bg-[#F6F4EF] border border-black/10 text-[#374151] hover:bg-gray-100"
                      }`}
                    >
                      On-site
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkMode("hybrid")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                        workMode === "hybrid"
                          ? "bg-[#111827] text-white"
                          : "bg-[#F6F4EF] border border-black/10 text-[#374151] hover:bg-gray-100"
                      }`}
                    >
                      Hybrid
                    </button>
                  </div>
                </div>

                {/* Commercial Display & Availability Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                      Commercial display
                    </label>
                    <input
                      type="text"
                      defaultValue="Contact for quote"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-2.5 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#0E5A44]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                      Availability
                    </label>
                    <input
                      type="text"
                      defaultValue="Available now"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-2.5 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#0E5A44]"
                    />
                  </div>
                </div>

                {/* Confirmation Checkbox */}
                <div className="flex items-center gap-2 mb-6">
                  <input
                    type="checkbox"
                    id="confirm-declarations"
                    checked={isChecked}
                    onChange={(e) => setIsChecked(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-[#0E5A44] focus:ring-[#0E5A44] accent-[#0E5A44]"
                  />
                  <label
                    htmlFor="confirm-declarations"
                    className="text-xs text-[#374151] font-medium"
                  >
                    I confirm these declarations are current and accurate.
                  </label>
                </div>

                {/* Step Indicators */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-[#C5DED5] text-xs font-bold">
                    Validate
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#111827] text-white text-xs font-bold">
                    Preview
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/15 text-[#6B7280] text-xs font-medium">
                    Confirm
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/15 text-[#6B7280] text-xs font-medium">
                    Publish
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/15 text-[#6B7280] text-xs font-medium">
                    Project
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                <button className="bg-[#111827] hover:bg-black text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors">
                  Validate & publish
                </button>
                <button className="bg-white hover:bg-gray-50 text-[#111827] border border-black/15 text-xs font-semibold px-5 py-3 rounded-xl transition-colors">
                  Pause service
                </button>
              </div>
            </div>

            {/* Right Column (#FCFBF9): Buyer-Facing Preview */}
            <div className="lg:col-span-3 bg-[#FCFBF9] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-4">
                  BUYER-FACING PREVIEW
                </span>

                {/* Card Container Preview */}
                <div className="bg-white rounded-3xl border border-black/10 p-5 shadow-xs flex flex-col justify-between min-h-[300px] relative overflow-hidden">
                  {/* Status Badge */}
                  <div className="flex items-center gap-2 bg-[#F4F1E8] px-3 py-1.5 rounded-xl self-end mb-4 text-[11px] font-bold text-[#111827]">
                    <span className="w-2 h-2 rounded-full bg-[#0E5A44]" />
                    <span>Available now</span>
                  </div>

                  {/* Profile & Service Details */}
                  <div className="mt-auto">
                    <p className="text-[11px] text-[#4B5563] leading-relaxed mb-4">
                      Open to relevant opportunities now; start timing confirmed
                      during the engagement.
                    </p>

                    <div className="flex items-center gap-3 pt-3 border-t border-black/5">
                      <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 border border-black/10">
                        <Image
                          src="/images/avail/9.png"
                          alt="Professional avatar preview"
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-[#111827] leading-tight">
                          Interim FP&A support
                        </span>
                        <span className="text-[10px] text-[#6B7280] font-mono mt-0.5">
                          Finance & Accounting › FP&A
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      <span className="bg-[#F6F4EF] text-[#374151] text-[9px] font-mono px-2 py-0.5 rounded-md">
                        Remote
                      </span>
                      <span className="bg-[#F6F4EF] text-[#374151] text-[9px] font-mono px-2 py-0.5 rounded-md">
                        [Region A]
                      </span>
                      <span className="bg-[#F6F4EF] text-[#374151] text-[9px] font-mono px-2 py-0.5 rounded-md">
                        Contact for quote
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explanatory Caption */}
              <p className="text-[10px] text-[#9CA3AF] leading-relaxed mt-4 font-mono">
                Exactly what buyers see, from the candidate version.
                Availability is a declaration, not verified.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
