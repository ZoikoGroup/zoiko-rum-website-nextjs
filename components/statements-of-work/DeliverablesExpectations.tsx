import React from "react";
import Image from "next/image";

export default function DeliverablesExpectations() {
  const leftGridCards = [
    {
      title: "Deliverable name",
      description:
        "A required descriptive label when the template uses deliverables.",
    },
    {
      title: "Linked scope items",
      description: "Traceability back to agreed work.",
    },
    {
      title: "Acceptance context",
      description:
        "Plain-language criteria/reference; acceptance authority belongs to Milestones.",
    },
    {
      title: "Commercial reference",
      description: "A pointer only when supported and authorized.",
    },
  ];

  const rightGridCards = [
    {
      title: "Description",
      description:
        "What is expected to be produced, without promising acceptance.",
    },
    {
      title: "Evidence expectation",
      description:
        "What may be submitted or referenced; runtime evidence lives in delivery workflows.",
    },
    {
      title: "Target timing reference",
      description:
        "A date/window only where applicable and authoritative — no invented SLA.",
    },
    {
      title: "Version binding",
      description:
        "Every deliverable definition belongs to a specific SOW version.",
    },
  ];

  return (
    <section className="bg-[#FFFFFF] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Tag & Main Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              DELIVERABLES & EVIDENCE EXPECTATIONS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-210 leading-[1.1]">
            What will be produced —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              without promising acceptance.
            </span>
          </h1>
        </div>

        {/* Content Layout: Left Image + 2-Column Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          {/* Left Column: Image Card */}
          <div className="lg:col-span-4 relative rounded-3xl overflow-hidden shadow-sm aspect-[4/5] lg:aspect-auto bg-neutral-200">
            <Image
              src="/images/statement/19.png"
              alt="Deliverables and Evidence Expectations"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: 2-Column Cards Layout */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              {leftGridCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col justify-center min-h-[120px]"
                >
                  <h3 className="text-base font-semibold text-[#1A1A1A] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[#555555] text-xs leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6">
              {rightGridCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6E2D8] flex flex-col justify-center min-h-[120px]"
                >
                  <h3 className="text-base font-semibold text-[#1A1A1A] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[#555555] text-xs leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
