"use client";

import React from "react";
import Image from "next/image";

interface EventFamilyCard {
  title: string;
  description: string;
  ownerLabel: string;
  imageSrc: string;
  imageAlt: string;
}

const EVENT_FAMILIES: EventFamilyCard[] = [
  {
    title: "Scope / agreement",
    description: "Proposal, SOW or contract version and change reference.",
    ownerLabel: "Contracts / SOW",
    imageSrc: "/images/audit/3.png",
    imageAlt: "Executive working on scope agreements and contract versions",
  },
  {
    title: "Authority / approval",
    description: "Approval request, decision and delegation context.",
    ownerLabel: "Approvals / authority",
    imageSrc: "/images/audit/4.png",
    imageAlt:
      "Professional reviewing authority approval requests and delegation contexts",
  },
  {
    title: "Delivery",
    description: "Milestone submission, acceptance and change.",
    ownerLabel: "Milestones",
    imageSrc: "/images/audit/5.png",
    imageAlt:
      "Team member managing milestone submissions and delivery acceptance",
  },
  {
    title: "Policy / controls",
    description: "Evaluation, version and context reference.",
    ownerLabel: "Policy Engine / Engagement Controls",
    imageSrc: "/images/audit/6.png",
    imageAlt: "Engineers evaluating policy versions and engagement controls",
  },
  {
    title: "Trust",
    description: "Verification or review state-change reference.",
    ownerLabel: "Trust specialist",
    imageSrc: "/images/audit/7.png",
    imageAlt: "Professionals analyzing verification and review state changes",
  },
  {
    title: "Payment",
    description: "Permitted funding, release, hold or refund state reference.",
    ownerLabel: "Payment source",
    imageSrc: "/images/audit/8.png",
    imageAlt:
      "Finance specialist checking permitted funding and payment states",
  },
  {
    title: "Dispute / concern",
    description: "Restricted case events — only if authorized.",
    ownerLabel: "Dispute / Trust & Safety",
    imageSrc: "/images/audit/9.png",
    imageAlt:
      "Support specialist handling restricted dispute and safety case events",
  },
  {
    title: "AI assistance",
    description: "Permitted assistance metadata where implemented.",
    ownerLabel: "AI governance / source domain",
    imageSrc: "/images/audit/10.png",
    imageAlt: "Developer monitoring permitted AI assistance metadata and logs",
  },
];

export default function RepresentativeEventFamiliesSection() {
  return (
    <section
      id="representative-event-families"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHAT IS TRACEABLE
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-3">
            Representative event families <br />
            <span className="text-[#0E5A44]">— each with its owner.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-xl leading-relaxed">
            Examples of source-owned events, not a claim that every event is
            captured.
          </p>
        </div>

        {/* 4-Column Bento Grid matching reference proportions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {EVENT_FAMILIES.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_16px_#0000000F] flex flex-col justify-between group"
            >
              {/* Top Image Container */}
              <div className="relative w-full aspect-[20/10] bg-gray-900 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Bottom Details Box */}
              <div className="p-6 flex flex-col justify-between gap-6 grow">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-[#111827] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Owner Footer */}
                <div className="pt-4 border-t border-black/10 flex flex-col gap-1">
                  <span className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Owner
                  </span>
                  <span className="text-xs font-semibold text-[#0E5A44] font-mono leading-tight">
                    {card.ownerLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
