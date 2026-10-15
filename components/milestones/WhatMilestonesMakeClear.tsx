import React from "react";
import Image from "next/image";
import { Flag, FileText, Check, Clock } from "lucide-react";

export default function WhatMilestonesMakeClear() {
  const cards = [
    {
      image: "/images/statement/8.png",
      icon: Flag,
      title: "Clear delivery stage",
      description:
        "Know what this stage expects and which work definition governs.",
      footerTag: "Milestone card + linked SOW badge",
    },
    {
      image: "/images/milestone/2.png",
      icon: FileText,
      title: "Evidence attached to the stage",
      description:
        "Submissions and supporting evidence stay connected to the milestone under review.",
      footerTag: "Evidence stack with version metadata",
    },
    {
      image: "/images/statement/9.png",
      icon: Check,
      title: "Explicit decision authority",
      description:
        "Acceptance is made by the permitted actor, against the current version.",
      footerTag: "Authority chip + review panel",
    },
    {
      image: "/images/statement/11.png",
      icon: Clock,
      title: "Durable history",
      description:
        "Changes, submissions and decisions remain traceable in the engagement record.",
      footerTag: "Timeline with actor + time + version",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              WHAT MILESTONES MAKE CLEAR
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-3xl leading-[1.1]">
            Clarity and traceability —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              not certainty of outcome.
            </span>
          </h1>
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#E6E2D8] flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Half-In / Half-Out Floating Badge */}
                  <div className="relative aspect-[16/10] w-full bg-neutral-100">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                    />
                    {/* Floating Icon Badge perfectly split between Image and Content Body */}
                    <div className="absolute -bottom-6 left-6 z-10 w-12 h-12 bg-[#EAF2F0] rounded-2xl flex items-center justify-center shadow-sm border-2 border-white">
                      <IconComponent className="w-5 h-5 text-[#0A6660]" />
                    </div>
                  </div>

                  {/* Body Content with Top Padding to accommodate the Badge */}
                  <div className="p-6 pt-10 flex flex-col">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[#555555] text-xs leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Footer Monospace Tag */}
                <div className="px-6 pb-6 pt-2">
                  <div className="w-full h-[1px] bg-[#F2EFE9] mb-4"></div>
                  <span className="font-mono text-[11px] text-[#777777] block uppercase">
                    {card.footerTag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
