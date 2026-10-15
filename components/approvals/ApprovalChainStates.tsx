import React from "react";
import Image from "next/image";

export default function ApprovalChainStates() {
  const states = [
    {
      image: "/images/app/5.png",
      badge: "Not required",
      badgeStyle: "bg-neutral-100 text-[#555555] border-[#E6E2D8]",
      dotColor: "bg-[#777777]",
      description:
        "No approval is required for this decision under the current configuration.",
    },
    {
      image: "/images/app/6.png",
      badge: "Pending",
      badgeStyle: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
      dotColor: "bg-[#D97706]",
      description: "A required approver decision has not yet been recorded.",
    },
    {
      image: "/images/app/7.png",
      badge: "Approved",
      badgeStyle: "bg-[#EAF2F0] text-[#0A6660] border-[#C5DFDC]",
      dotColor: "bg-[#0A6660]",
      description: "Required approvals are recorded for this exact version.",
    },
    {
      image: "/images/app/8.png",
      badge: "Rejected or returned",
      badgeStyle: "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]",
      dotColor: "bg-[#DC2626]",
      description:
        "The decision was rejected or returned for changes; history is kept.",
    },
    {
      image: "/images/app/9.png",
      badge: "EXCEPTION",
      badgeStyle:
        "bg-[#111827] text-white border-[#111827] font-mono tracking-wider text-[10px]",
      dotColor: "bg-[#36B3A8]",
      description:
        "Handled through an explicit, permissioned and recorded exception path.",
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
                APPROVAL CHAIN STATES
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.1]">
              Five states,{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                always labelled in words.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Shared across Contracts &amp; Controls. A state describes the scope
            of an authoritative workflow decision — nothing more.
          </p>
        </div>

        {/* 5-Column Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-full">
          {states.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Image Header */}
                <div className="relative aspect-[16/10] w-full bg-neutral-100">
                  <Image
                    src={card.image}
                    alt={card.badge}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content Body */}
                <div className="p-6 flex flex-col items-start gap-3">
                  {/* Status Badge */}
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${card.badgeStyle}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${card.dotColor}`}
                    ></span>
                    {card.badge}
                  </span>

                  {/* Description */}
                  <p className="text-[#555555] text-xs leading-relaxed mt-1">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
