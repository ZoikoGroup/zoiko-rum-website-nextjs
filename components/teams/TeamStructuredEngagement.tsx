"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Users, Briefcase, ShieldCheck } from "lucide-react";

const STAGES = [
  {
    number: 1,
    title: "Need",
    subtitle:
      "Capture the expertise gap and the outcome your team needs, without procurement complexity.",
    yourTeam: "Capture the expertise gap and intended outcome.",
    professional:
      "Publishes services, evidence and availability where supported.",
    zoikoRum:
      "Structures the requirement so the whole team works from one version.",
  },
  {
    number: 2,
    title: "Discover together",
    subtitle:
      "Explore potential candidates, credentials, and track records collaboratively.",
    yourTeam:
      "Review suggested matches and share candidate profiles internally.",
    professional:
      "Provides up-to-date credential facts and portfolio evidence.",
    zoikoRum:
      "Filters profiles based on verified trust states and active policies.",
  },
  {
    number: 3,
    title: "Shortlist",
    subtitle:
      "Compare top candidates in a single shared context on source-backed facts.",
    yourTeam: "Add internal evaluation notes and select top options.",
    professional: "Responds to clarifying questions and confirms availability.",
    zoikoRum:
      "Maintains evaluation history and records shortlist changes without approving.",
  },
  {
    number: 4,
    title: "Define",
    subtitle:
      "Formalize project scope, deliverables, and milestone conditions.",
    yourTeam: "Detail scope, timeline, budget, and approval criteria.",
    professional: "Submits detailed proposal and statement of work (SOW).",
    zoikoRum: "Binds scope and versioning to the active contract record.",
  },
  {
    number: 5,
    title: "Engage",
    subtitle: "Route for authority sign-off and execute binding agreements.",
    yourTeam: "Triggers designated approval workflows and executes agreement.",
    professional: "Signs terms and prepares project onboarding.",
    zoikoRum: "Verifies authorization limits and logs execution state.",
  },
  {
    number: 6,
    title: "Deliver & retain",
    subtitle:
      "Track project milestones, acceptance, and build organizational knowledge.",
    yourTeam:
      "Reviews deliverables, accepts work, and authorizes payment release.",
    professional: "Submits evidence of completion against agreed milestones.",
    zoikoRum: "Preserves durable audit records and updates payment states.",
  },
] as const;

const HANDOFF_ITEMS = [
  {
    action: "Request proposal",
    owner: "Marketplace · requirement version kept with the request",
  },
  {
    action: "Review proposal",
    owner: "Proposal and Contracts · summary and version in the workspace",
  },
  {
    action: "Define scope",
    owner: "Contracts, SOW and Milestones",
  },
  {
    action: "Complete approvals",
    owner: "Approval Workflows · exact version shown",
  },
  {
    action: "Execute agreement",
    owner: "Contracts",
  },
  {
    action: "Manage change",
    owner: "Contracts with Policy and Approval",
  },
  {
    action: "Deliver",
    owner: "Milestones and Deliverables",
  },
] as const;

export default function TeamStructuredEngagement() {
  const [activeStage, setActiveStage] = useState<number>(1);
  const currentStage =
    STAGES.find((s) => s.number === activeStage) || STAGES[0];

  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              From shortlist to structured engagement
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            Move from shortlist to scope, contract and delivery without losing
            the version that was agreed.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Select a stage to see what your team does, what the professional
            does and what ZoikoRum is responsible for.
          </p>
        </div>

        {/* Stepper Timeline Bar */}
        <div className="w-full mb-8 overflow-x-auto pb-4">
          <div className="min-w-[640px] relative flex items-center justify-between px-6">
            {/* Horizontal Line behind steps */}
            <div className="absolute top-1/2 left-12 right-12 h-[2px] bg-gray-300 -translate-y-1/2 -z-0" />

            {STAGES.map((stage) => {
              const isActive = stage.number === activeStage;
              return (
                <div
                  key={stage.number}
                  onClick={() => setActiveStage(stage.number)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-[#0B6657] text-white ring-4 ring-[#0B6657]/20 shadow-sm"
                        : "bg-white text-gray-700 border border-gray-300 group-hover:border-[#0B6657]"
                    }`}
                  >
                    {stage.number}
                  </div>
                  <span
                    className={`mt-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-[#0E2430]"
                        : "text-gray-500 group-hover:text-[#0E2430]"
                    }`}
                  >
                    {stage.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Detail Card */}
        <div className="w-full bg-white rounded-3xl p-8 md:p-10 border border-gray-200/80 shadow-sm mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Stage Info */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="text-xs font-semibold text-[#0B6657] uppercase tracking-wider mb-2">
                Stage {currentStage.number} of 6
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-[#0E2430] mb-3">
                {currentStage.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {currentStage.subtitle}
              </p>
            </div>

            {/* 3 Responsibility Sub-cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Your Team */}
              <div className="bg-[#F3F4F0] rounded-2xl p-5 border border-gray-200/60 flex flex-col items-start">
                <div className="w-8 h-8 rounded-lg bg-[#0B6657] text-[#FFFFFF] flex items-center justify-center mb-3">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#0B6657] mb-1">
                  Your team
                </span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {currentStage.yourTeam}
                </p>
              </div>

              {/* Professional or Firm */}
              <div className="bg-[#F3F4F0] rounded-2xl p-5 border border-gray-200/60 flex flex-col items-start">
                <div className="w-8 h-8 rounded-lg bg-[#0B6657] text-[#FFFFFF] flex items-center justify-center mb-3">
                  <Briefcase className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#0B6657] mb-1">
                  Professional or firm
                </span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {currentStage.professional}
                </p>
              </div>

              {/* ZoikoRum */}
              <div className="bg-[#F3F4F0] rounded-2xl p-5 border border-gray-200/60 flex flex-col items-start">
                <div className="w-8 h-8 rounded-lg bg-[#0B6657] text-[#FFFFFF] flex items-center justify-center mb-3">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#0B6657] mb-1">
                  ZoikoRum
                </span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {currentStage.zoikoRum}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Table + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          {/* Table Column */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-gray-200/80 shadow-sm p-6 md:p-8 flex flex-col justify-between">
            <h4 className="font-bold text-lg text-[#0E2430] mb-6">
              Who owns each handoff
            </h4>
            <div className="flex flex-col w-full divide-y divide-gray-200/80">
              {HANDOFF_ITEMS.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 py-3.5 items-center text-xs sm:text-sm"
                >
                  <span className="col-span-5 font-semibold text-[#0E2430]">
                    {item.action}
                  </span>
                  <span className="col-span-7 text-gray-600 pl-2">
                    {item.owner}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-6 flex items-center justify-center w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/images/teams/5.png"
                alt="Move from shortlist to scope, contract and delivery illustration showing connected stages and team workflows"
                fill
                className="object-cover"
                sizes="(max-w-7xl) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
