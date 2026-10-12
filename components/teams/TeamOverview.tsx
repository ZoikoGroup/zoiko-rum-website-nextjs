"use client";

import React from "react";
import {
  Users,
  FileText,
  ShieldCheck,
  FolderCheck,
  Sliders,
  UserCheck,
  GitCommit,
  RotateCcw,
  BarChart3,
} from "lucide-react";

const TOP_FEATURES = [
  {
    icon: Users,
    title: "Shared sourcing",
    description:
      "Keep the requirement, shortlist and evaluation context visible to the right collaborators.",
  },
  {
    icon: FileText,
    title: "Clear roles",
    description:
      "Show who is requesting, collaborating and, where configured, who holds formal authority.",
  },
  {
    icon: ShieldCheck,
    title: "Governed engagement",
    description:
      "Connect proposal, scope, contract, milestones, changes and relevant payment state.",
  },
  {
    icon: FolderCheck,
    title: "Consolidated records",
    description:
      "Retain a coherent team-visible history instead of losing decisions across tools.",
  },
] as const;

const USE_CASE_CARDS = [
  {
    icon: Sliders,
    iconBg: "bg-[#0B6657]/10 text-[#0B6657]",
    title: "A capability gap blocks a project",
    description:
      "Bring in external professional expertise for a defined outcome, without treating the engagement like permanent headcount.",
    style: "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm",
  },
  {
    icon: UserCheck,
    iconBg: "bg-[#0B6657]/10 text-[#0B6657]",
    title: "Several people evaluate the same candidates",
    description:
      "Share the requirement and shortlist so the team evaluates from one current context.",
    style: "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm",
  },
  {
    icon: GitCommit,
    iconBg: "bg-[#0B6657]/10 text-[#0B6657]",
    title: "An engagement has several handoffs",
    description:
      "Keep proposal, scope, approvals, milestones and changes connected to the engagement record.",
    style: "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm",
  },
  {
    icon: RotateCcw,
    iconBg: "bg-[#D97706]/10 text-[#D97706]",
    title: "The team will use external expertise again",
    description:
      "Retain structured context and prior records to reduce repeated setup, without turning history into a suitability score.",
    style: "bg-white text-[#0E2430] border border-gray-200/80 shadow-sm",
  },
  {
    icon: BarChart3,
    iconBg: "bg-[#63D6A6]/20 text-[#63D6A6]",
    title: "Governance has become organization-wide",
    description:
      "Move to enterprise policy, identity, authority and portfolio controls when the problem crosses teams.",
    style: "bg-[#0E2430] text-white shadow-md",
  },
  {
    icon: null,
    iconBg: "",
    title: "Not sure which category fits?",
    description:
      "Describe the outcome. ZoikoRum suggests categories and capabilities your team can review and edit before anything is shared.",
    style: "bg-transparent text-[#0E2430] border border-dashed border-gray-300", // No background, dashed border
  },
] as const;

export default function TeamOverview() {
  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Top 4 Features Grid with subtle separators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full border-b border-gray-300/60 pb-16 mb-16">
          {TOP_FEATURES.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div
                key={index}
                className={`flex flex-col items-start text-left pr-4 ${
                  index !== TOP_FEATURES.length - 1
                    ? "lg:border-r lg:border-gray-300/60"
                    : ""
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-[#0B6657]/10 text-[#0B6657] flex items-center justify-center mb-4">
                  <IconComp className="w-4 h-4 stroke-[2]" />
                </div>
                <h3 className="font-bold text-base text-[#0E2430] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Section Title Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              When teams need specialist capacity
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Bring in the expertise the team needs, without fragmenting the
            engagement that follows.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Recognize the moment, then start from one shared context.
          </p>
        </div>

        {/* 3x2 Grid for Use Cases & Governance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {USE_CASE_CARDS.map((card, index) => {
            const IconComp = card.icon;
            return (
              <div
                key={index}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${card.style}`}
              >
                <div>
                  {IconComp && (
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 ${card.iconBg}`}
                    >
                      <IconComp className="w-5 h-5 stroke-[2]" />
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-3 leading-snug">
                    {card.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${card.style.includes("bg-[#0E2430]") ? "text-gray-300" : "text-gray-600"}`}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
