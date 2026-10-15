import React from "react";
import Image from "next/image";

export default function MilestoneAnatomy() {
  const anatomyRows = [
    {
      number: "01",
      title: "Header",
      detail: "MS-02 · Deliverable review · seq 2 · Submitted · v3",
      active: true,
    },
    {
      number: "02",
      title: "Governing context",
      detail: "Engagement · SOW v4 · Deliverable A",
      active: false,
    },
    {
      number: "03",
      title: "Delivery definition",
      detail: "Objective · expected deliverable · evidence expectations",
      active: false,
    },
    {
      number: "04",
      title: "Timing",
      detail: "[Target window, if configured]",
      active: false,
    },
    {
      number: "05",
      title: "Professional actor",
      detail: "Example Advisory LLC · delivery lead",
      active: false,
    },
    {
      number: "06",
      title: "Acceptance context",
      detail: "Criteria from SOW v4 · Finance Lead",
      active: false,
    },
    {
      number: "07",
      title: "Submission",
      detail: "v2 · 3 items · [submitted by / time]",
      active: false,
    },
    { number: "08", title: "Decision", detail: "Pending", active: false },
    {
      number: "09",
      title: "Payment relationship",
      detail: "Linked · open payment record",
      active: false,
    },
    {
      number: "10",
      title: "History",
      detail: "Versions · submissions · decisions · events",
      active: false,
    },
  ];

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
                MILESTONE ANATOMY
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-xl leading-[1.1]">
              One milestone,{" "}
              <span className="text-[#0A6660] font-semibold">annotated.</span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Select a region of the example card to see what it holds and where
            its boundary sits.
          </p>
        </div>

        {/* Main Grid Layout: Left Annotated Card, Right Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Milestone Anatomy Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-sm flex flex-col gap-6">
            {/* Card Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE6DD]">
              <span className="text-sm font-semibold text-[#1A1A1A]">
                MS-02 · Milestone 2 · Deliverable review
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                  Submitted for review
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#F2EFE9] text-[#555555]">
                  v3
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#F2EFE9] text-[#555555]">
                  EXAMPLE
                </span>
              </div>
            </div>

            {/* Anatomy List Rows */}
            <div className="flex flex-col">
              {anatomyRows.map((row, index) => (
                <div
                  key={row.number}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between py-3.5 px-4 rounded-xl transition-colors ${
                    row.active
                      ? "bg-[#EAF2F0] border border-[#C5DFDC]"
                      : "hover:bg-[#FAF8F5]"
                  } ${index < anatomyRows.length - 1 ? "mb-1" : ""}`}
                >
                  <div className="flex items-center gap-4 mb-1 sm:mb-0">
                    <span
                      className={`text-xs font-mono font-semibold ${row.active ? "text-[#0A6660]" : "text-[#777777]"}`}
                    >
                      {row.number}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold ${row.active ? "text-[#0A6660]" : "text-[#1A1A1A]"}`}
                    >
                      {row.title}
                    </span>
                  </div>
                  <span
                    className={`text-xs ${row.active ? "text-[#0A6660] font-medium" : "text-[#555555]"}`}
                  >
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-[4/5] bg-neutral-200 border border-[#E6E2D8] shadow-sm">
            <Image
              src="/images/milestone/4.png"
              alt="Milestone anatomy review"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
