"use client";

import React, { useState } from "react";
import { Search, Check } from "lucide-react";

export default function StructuredScope() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);

  const scopeItems = [
    {
      number: "01",
      title: "Workstream A · current-state review",
      meta: "Professional · Deliverable A",
      status: "Included",
      statusBg: "bg-[#EAF2F0] text-[#0A6660] border-[#D1E2DE]",
      description: "REVIEW EXISTING PROCESSES IN THE AGREED AREAS.",
      responsibleParty: "PROFESSIONAL",
      linkedDeliverable: "DELIVERABLE A",
      milestoneRef: "MILESTONE 1",
      assumptions: "A1 · ENVIRONMENT",
      changeNote: "ORIGINAL",
    },
    {
      number: "02",
      title: "Workstream B · recommendations",
      meta: "Shared · Deliverable B",
      status: "Included",
      statusBg: "bg-[#EAF2F0] text-[#0A6660] border-[#D1E2DE]",
      description: "DEVELOP RECOMMENDATIONS BASED ON REVIEW FINDINGS.",
      responsibleParty: "SHARED",
      linkedDeliverable: "DELIVERABLE B",
      milestoneRef: "MILESTONE 2",
      assumptions: "A2 · ACCESS",
      changeNote: "ORIGINAL",
    },
    {
      number: "03",
      title: "Workstream C · regional rollout plan",
      meta: "Professional · Deliverable C",
      status: "Changed",
      statusBg: "bg-[#FDF6E2] text-[#8C6D1B] border-[#F0E1BD]",
      description: "CREATE REGIONAL ROLLOUT STRATEGY AND TIMELINE.",
      responsibleParty: "PROFESSIONAL",
      linkedDeliverable: "DELIVERABLE C",
      milestoneRef: "MILESTONE 3",
      assumptions: "A3 · TIMELINE",
      changeNote: "UPDATED SCOPE",
    },
    {
      number: "04",
      title: "Stakeholder workshops",
      meta: "Shared · Deliverable B",
      status: "Included",
      statusBg: "bg-[#EAF2F0] text-[#0A6660] border-[#D1E2DE]",
      description: "FACILITATE ALIGNMENT SESSIONS WITH KEY STAKEHOLDERS.",
      responsibleParty: "SHARED",
      linkedDeliverable: "DELIVERABLE B",
      milestoneRef: "MILESTONE 1",
      assumptions: "A4 · AVAILABILITY",
      changeNote: "ORIGINAL",
    },
    {
      number: "05",
      title: "Ongoing operational support",
      meta: "Not applicable · —",
      status: "Excluded",
      statusBg: "bg-[#FCE8E6] text-[#A63A3A] border-[#F2C5C2]",
      description: "POST-IMPLEMENTATION OPERATIONAL MAINTENANCE AND SUPPORT.",
      responsibleParty: "NOT APPLICABLE",
      linkedDeliverable: "—",
      milestoneRef: "—",
      assumptions: "—",
      changeNote: "EXCLUDED",
    },
    {
      number: "06",
      title: "Implementation of systems",
      meta: "Not applicable · —",
      status: "Excluded",
      statusBg: "bg-[#FCE8E6] text-[#A63A3A] border-[#F2C5C2]",
      description: "TECHNICAL DEPLOYMENT AND SYSTEM INTEGRATION.",
      responsibleParty: "NOT APPLICABLE",
      linkedDeliverable: "—",
      milestoneRef: "—",
      assumptions: "—",
      changeNote: "EXCLUDED",
    },
  ];

  const filteredItems = scopeItems.filter((item) => {
    if (activeFilter === "All") return true;
    return item.status.toLowerCase() === activeFilter.toLowerCase();
  });

  const selectedItem = scopeItems[selectedItemIndex];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                STRUCTURED SCOPE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Included, excluded, owned{" "}
              <span className="text-[#1A1A1A]">—</span>{" "}
              <span className="text-[#0A6660] font-semibold">
                never implied.
              </span>
            </h1>
          </div>

          {/* Subtitle instructions */}
          <p className="text-[#555555] text-sm max-w-xs leading-relaxed lg:text-right">
            Search the demo scope, filter by state and select an item to see its
            full field contract.
          </p>
        </div>

        {/* Main Interface Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Search, Filters & List */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col gap-6">
            {/* Search and Status Indicators Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888888]" />
                <input
                  type="text"
                  placeholder="Search scope items..."
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#E6E2D8] rounded-full text-sm text-[#1A1A1A] placeholder-[#888888] focus:outline-none focus:border-[#0A6660] transition-colors"
                />
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-[#555555] px-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0A6660]"></span>
                  <span>Saved</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#D1D1C7]"></span>
                  <span>not approved</span>
                </div>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {["All", "Included", "Excluded", "Changed"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-150 border ${
                    activeFilter === filter
                      ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                      : "bg-white text-[#555555] border-[#E6E2D8] hover:border-[#1A1A1A]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Items List */}
            <div className="flex flex-col gap-3">
              {filteredItems.map((item, index) => {
                const isSelected = selectedItemIndex === index;
                return (
                  <div
                    key={index}
                    onClick={() => setSelectedItemIndex(index)}
                    className={`p-4 rounded-2xl border transition-all duration-150 cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "border-[#1A1A1A] shadow-sm bg-white"
                        : "border-[#E6E2D8] bg-white hover:border-[#B8B4AC]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-[#888888]">
                        {item.number}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-0.5">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#555555]">{item.meta}</p>
                      </div>
                    </div>
                    <div>
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full border ${item.statusBg}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Field Contract & Feature Bullets */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Field Contract Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[#EAE6DD] pb-4">
                <h3 className="text-sm font-semibold text-[#1A1A1A]">
                  {selectedItem.title}
                </h3>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full border ${selectedItem.statusBg}`}
                >
                  {selectedItem.status}
                </span>
              </div>

              <div className="flex flex-col gap-4 text-xs font-mono">
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-[#888888] uppercase">Description</span>
                  <span className="col-span-2 text-[#1A1A1A] uppercase">
                    {selectedItem.description}
                  </span>
                </div>
                <div className="w-full h-[1px] bg-[#F2EFE9]"></div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-[#888888] uppercase">
                    Responsible party
                  </span>
                  <span className="col-span-2 text-[#1A1A1A] uppercase">
                    {selectedItem.responsibleParty}
                  </span>
                </div>
                <div className="w-full h-[1px] bg-[#F2EFE9]"></div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-[#888888] uppercase">
                    Linked deliverable
                  </span>
                  <span className="col-span-2 text-[#1A1A1A] uppercase">
                    {selectedItem.linkedDeliverable}
                  </span>
                </div>
                <div className="w-full h-[1px] bg-[#F2EFE9]"></div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-[#888888] uppercase">
                    Milestone ref.
                  </span>
                  <span className="col-span-2 text-[#1A1A1A] uppercase">
                    {selectedItem.milestoneRef}
                  </span>
                </div>
                <div className="w-full h-[1px] bg-[#F2EFE9]"></div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-[#888888] uppercase">Assumptions</span>
                  <span className="col-span-2 text-[#1A1A1A] uppercase">
                    {selectedItem.assumptions}
                  </span>
                </div>
                <div className="w-full h-[1px] bg-[#F2EFE9]"></div>

                <div className="grid grid-cols-3 gap-2">
                  <span className="text-[#888888] uppercase">Change note</span>
                  <span className="col-span-2 text-[#1A1A1A] uppercase">
                    {selectedItem.changeNote}
                  </span>
                </div>
              </div>
            </div>

            {/* Bullet Points Note Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#0A6660] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-[#555555] leading-relaxed">
                  Included and excluded work shown with text labels and icons{" "}
                  <span className="text-[#1A1A1A]">—</span> never color alone.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#0A6660] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-[#555555] leading-relaxed">
                  Removed items stay visible in compare; history is never
                  deleted.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#0A6660] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-[#555555] leading-relaxed">
                  &ldquo;Saved&rdquo; never implies approved or executed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
