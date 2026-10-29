"use client";

import React, { useState } from "react";
import Image from "next/image";

interface EventFamilyFilter {
  id: string;
  label: string;
  count: number;
}

interface WebhookEventCard {
  key: string;
  title: string;
  description: string;
  family: string;
  familyId: string;
  version: string;
  status: "Current" | "Preview" | "Deprecated";
  isFeatured?: boolean;
}

const EVENT_FAMILIES: EventFamilyFilter[] = [
  { id: "all", label: "All families", count: 4 },
  { id: "family_a", label: "[Event family A]", count: 2 },
  { id: "family_b", label: "[Event family B]", count: 1 },
  { id: "family_c", label: "[Event family C]", count: 1 },
  { id: "deprecated", label: "Deprecated only", count: 0 },
];

const WEBHOOK_EVENTS: WebhookEventCard[] = [
  {
    key: "[family_a.event_one]",
    title: "[Event title]",
    description: "[Approved trigger meaning from source.]",
    family: "[Event family A]",
    familyId: "family_a",
    version: "Version · [source]",
    status: "Current",
    isFeatured: true,
  },
  {
    key: "[family_a.event_two]",
    title: "[Event title]",
    description: "[Approved trigger meaning from source.]",
    family: "[Event family A]",
    familyId: "family_a",
    version: "Version · [source]",
    status: "Preview",
  },
  {
    key: "[family_b.event_one]",
    title: "[Event title]",
    description: "[Approved trigger meaning from source.]",
    family: "[Event family B]",
    familyId: "family_b",
    version: "Version · [source]",
    status: "Current",
  },
  {
    key: "[family_c.event_one]",
    title: "[Event title]",
    description: "[Approved trigger meaning from source.]",
    family: "[Event family C]",
    familyId: "family_c",
    version: "Version · [source]",
    status: "Current",
  },
];

export default function WebhookEventCatalogSection() {
  const [selectedFamily, setSelectedFamily] = useState<string>("all");

  const filteredEvents = WEBHOOK_EVENTS.filter((event) => {
    if (selectedFamily === "all") return true;
    if (selectedFamily === "deprecated") return event.status === "Deprecated";
    return event.familyId === selectedFamily;
  });

  return (
    <section
      id="event-catalog"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                EVENT CATALOG
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Browse published, <br />
              <span className="text-[#0E5A44]">source-backed events.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Event families and records come only from the approved Webhook Event
            Registry — the names below are template placeholders.
          </p>
        </div>

        {/* Master Catalog Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar: Event Families Filter Navigation & Visual Card */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase mb-1">
                EVENT FAMILIES
              </span>

              {EVENT_FAMILIES.map((family) => {
                const isActive = selectedFamily === family.id;

                return (
                  <button
                    key={family.id}
                    type="button"
                    onClick={() => setSelectedFamily(family.id)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-xl border text-xs font-mono font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0F151B] text-white border-[#0F151B] shadow-2xs font-bold"
                        : "bg-white text-[#111827] border-black/10 hover:border-black/20"
                    }`}
                  >
                    <span>{family.label}</span>
                    <span
                      className={`text-[11px] ${
                        isActive ? "text-gray-400" : "text-[#6B7280]"
                      }`}
                    >
                      {family.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sidebar Visual Context Image */}
            <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/webhooks/2.png"
                alt="Developer working at desk configuring source-controlled webhooks"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Area: Webhook Events 2x2 Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredEvents.map((event, idx) => {
              const isSelected = event.isFeatured;

              return (
                <div
                  key={idx}
                  className={`bg-white rounded-[24px] p-6 border flex flex-col justify-between gap-6 transition-all ${
                    isSelected
                      ? "border-[#0E5A44] ring-1 ring-[#0E5A44] shadow-[0_4px_16px_#0E5A441A]"
                      : "border-black/10 shadow-[0_4px_12px_#0000001A] hover:border-black/20"
                  }`}
                >
                  {/* Top Key & Status Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold bg-[#0F151B] text-[#9ED6CF] px-3 py-1 rounded-lg">
                      {event.key}
                    </span>

                    <span
                      className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border ${
                        event.status === "Current"
                          ? "bg-[#E1EDE8] text-[#0E5A44] border-black/5"
                          : event.status === "Preview"
                            ? "bg-[#FEF3C7] text-[#92400E] border-amber-200"
                            : "bg-gray-100 text-[#6B7280] border-black/10"
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold text-[#111827]">
                      {event.title}
                    </h3>
                    <p className="text-xs text-[#4B5563] font-normal leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Bottom Metadata Tags */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-black/5">
                    <span className="text-[10px] font-mono font-medium text-[#4B5563] bg-gray-100 border border-black/5 px-2.5 py-1 rounded-md">
                      {event.family}
                    </span>
                    <span className="text-[10px] font-mono font-medium text-[#4B5563] bg-gray-100 border border-black/5 px-2.5 py-1 rounded-md">
                      {event.version}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
