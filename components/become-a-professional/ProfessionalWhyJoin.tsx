"use client";

import React from "react";
import {
  ShieldCheck,
  Search,
  FileText,
  CreditCard,
  Briefcase,
  Sliders,
} from "lucide-react";

const WHY_JOIN_CARDS = [
  {
    icon: ShieldCheck,
    iconBg: "bg-[#0B6657]/10 text-[#0B6657]",
    title: "Credibility",
    description:
      "Show verified identity and relevant professional evidence clearly.",
  },
  {
    icon: Search,
    iconBg: "bg-[#0369A1]/10 text-[#0369A1]",
    title: "Qualified demand",
    description:
      "Be discovered by buyers searching for your expertise and engagement fit.",
  },
  {
    icon: FileText,
    iconBg: "bg-gray-200/80 text-[#0E2430]",
    title: "Clear scope",
    description:
      "Use structured proposals, milestones and change control to reduce ambiguity.",
  },
  {
    icon: CreditCard,
    iconBg: "bg-[#D97706]/10 text-[#D97706]",
    title: "Payment confidence",
    description:
      "Use supported payment workflows tied to agreed engagement state.",
  },
  {
    icon: Briefcase,
    iconBg: "bg-[#0B6657]/10 text-[#0B6657]",
    title: "Professional record",
    description:
      "Build a durable history of completed engagements and permitted verified outcomes.",
  },
  {
    icon: Sliders,
    iconBg: "bg-gray-200/80 text-[#0E2430]",
    title: "Control",
    description:
      "Choose availability, services, pricing model and the opportunities you pursue.",
  },
] as const;

export default function ProfessionalWhyJoin() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Why join
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Build your professional reputation on evidence, not noise.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            What ZoikoRum gives professionals and firms, without promising work
            or income.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {WHY_JOIN_CARDS.map((card, index) => {
            const IconComp = card.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-gray-200/80 shadow-sm flex flex-col justify-start text-left"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 ${card.iconBg}`}
                >
                  <IconComp className="w-5 h-5 stroke-[2]" />
                </div>

                <h3 className="text-xl font-bold text-[#0E2430] mb-3">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
