import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function MilestoneAcceptanceContext() {
  const tableData = [
    {
      view: "Milestone reference",
      shownHere: "Name, sequence, target window, linked deliverables",
      notOwnedHere: "Runtime status changes",
    },
    {
      view: "Acceptance context",
      shownHere: "Criteria reference and acceptance role",
      notOwnedHere: "Acceptance / rejection / resubmission flow",
    },
    {
      view: "Evidence expectation",
      shownHere: "Required evidence type/description",
      notOwnedHere: "Evidence repository and upload",
    },
    {
      view: "Commercial reference",
      shownHere: "Linked commercial context",
      notOwnedHere: "Funding, release, hold, refund logic",
    },
    {
      view: "Change impact",
      shownHere: "Whether a SOW change affects milestone definition",
      notOwnedHere: "Runtime recalculation",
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
                MILESTONE & ACCEPTANCE CONTEXT
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Defined here.{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                Run in Milestones.
              </span>
            </h1>
          </div>

          {/* Top Right Link */}
          <div>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[#1A1A1A] hover:text-[#0A6660] font-medium text-sm transition-colors duration-150"
            >
              Explore Milestones
              <ArrowRight className="w-4 h-4 text-[#0A6660]" />
            </a>
          </div>
        </div>

        {/* Content Section: Left Image & Right Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Column: Image Card */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-sm aspect-[4/3] lg:aspect-[1/1] bg-neutral-200">
            <Image
              src="/images/statement/22.png"
              alt="Milestone and Acceptance Context"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Comparison Table */}
          <div className="lg:col-span-7 flex flex-col w-full overflow-x-auto">
            {/* Table Header */}
            <div className="grid grid-cols-3 gap-4 border-b border-[#E6E2D8] pb-4 min-w-[500px]">
              <span className="font-mono text-[11px] text-[#6B7280] tracking-widest uppercase">
                SOW VIEW
              </span>
              <span className="font-mono text-[11px] text-[#6B7280] tracking-widest uppercase">
                SHOWN HERE
              </span>
              <span className="font-mono text-[11px] text-[#6B7280] tracking-widest uppercase">
                NOT OWNED HERE
              </span>
            </div>

            {/* Table Body */}
            <div className="flex flex-col min-w-[500px]">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-4 py-6 border-b border-[#EAE6DD] items-center text-sm"
                >
                  <span className="font-semibold text-[#1A1A1A]">
                    {row.view}
                  </span>
                  <span className="text-[#555555] leading-relaxed">
                    {row.shownHere}
                  </span>
                  <span className="text-[#777777] leading-relaxed">
                    {row.notOwnedHere}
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
