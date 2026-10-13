"use client";

import React from "react";

const RESOURCE_CARDS = [
  {
    title: "Build a credible profile",
    description: "Present your profile and services clearly and factually.",
    linkText: "Profile guidance",
    href: "#",
  },
  {
    title: "Write a proposal",
    description: "Prepare scope, milestones and your commercial approach.",
    linkText: "Proposal guide",
    href: "#",
  },
  {
    title: "Manage scope and change",
    description: "Versions, milestones and change control.",
    linkText: "Scope guide",
    href: "#",
  },
  {
    title: "Understand verification",
    description: "What each check means and how statuses appear.",
    linkText: "Verification guide",
    href: "#",
  },
  {
    title: "Prepare for contracts and delivery",
    description: "Agreements, milestones and engagement records.",
    linkText: "How ZoikoRum works",
    href: "#",
  },
  {
    title: "Get professional support",
    description: "Help with your application, verification or the marketplace.",
    linkText: "Professional Support",
    href: "#",
  },
] as const;

export default function ProfessionalResources() {
  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Professional resources
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430]">
            Guidance for every stage.
          </h2>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {RESOURCE_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-200/80 shadow-sm hover:border-gray-300 transition-colors flex flex-col justify-between items-start text-left"
            >
              <div>
                <h3 className="text-lg font-bold text-[#0E2430] mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              <a
                href={card.href}
                className="text-xs sm:text-sm font-semibold text-[#0B6657] hover:underline inline-flex items-center"
              >
                {card.linkText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
