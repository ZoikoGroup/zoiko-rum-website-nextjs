"use client";

import React, { useState } from "react";
import { HelpCircle, Users, Shield } from "lucide-react";

const STAGES = [
  {
    id: 1,
    name: "Source",
    title: "Source",
    description:
      "Find professional expertise through the marketplace: search by need, browse categories, review profiles or post a requirement.",
    cards: [
      {
        icon: HelpCircle,
        label: "Enterprise question",
        text: "Can we find the expertise we need?",
      },
      {
        icon: Users,
        label: "What buyers do",
        text: "Search by need, expertise and relevant filters.",
      },
      {
        icon: Shield,
        label: "Control layer",
        text: "Marketplace availability with trust-aware attributes.",
      },
    ],
  },
  {
    id: 2,
    name: "Qualify",
    title: "Qualify",
    description:
      "Verify eligibility, credentials, conflict declarations, and organization-defined policies before shortlisting.",
    cards: [
      {
        icon: HelpCircle,
        label: "Enterprise question",
        text: "Is this provider eligible and verified?",
      },
      {
        icon: Users,
        label: "What buyers do",
        text: "Review eligibility checks and compliance status.",
      },
      {
        icon: Shield,
        label: "Control layer",
        text: "Configured requirements and status evaluation.",
      },
    ],
  },
  {
    id: 3,
    name: "Govern",
    title: "Govern",
    description:
      "Establish explicit decision authority, approval workflows, and role-based sign-offs across internal stakeholders.",
    cards: [
      {
        icon: HelpCircle,
        label: "Enterprise question",
        text: "Who has authority to approve this step?",
      },
      {
        icon: Users,
        label: "What buyers do",
        text: "Route approvals through configured workflows.",
      },
      {
        icon: Shield,
        label: "Control layer",
        text: "Explicit approval routing and authority enforcement.",
      },
    ],
  },
  {
    id: 4,
    name: "Engage",
    title: "Engage",
    description:
      "Formalize statements of work, terms, milestones, and deliverable schedules in structured operational contracts.",
    cards: [
      {
        icon: HelpCircle,
        label: "Enterprise question",
        text: "Are scope, terms, and milestones clear?",
      },
      {
        icon: Users,
        label: "What buyers do",
        text: "Finalize contracts and register active milestones.",
      },
      {
        icon: Shield,
        label: "Control layer",
        text: "Operational contract binding and milestone tracking.",
      },
    ],
  },
  {
    id: 5,
    name: "Control",
    title: "Control",
    description:
      "Manage changes, track delivery progress, and execute release conditions tied directly to verified milestone state.",
    cards: [
      {
        icon: HelpCircle,
        label: "Enterprise question",
        text: "Is delivery progressing with budget control?",
      },
      {
        icon: Users,
        label: "What buyers do",
        text: "Approve milestone outputs and track payment states.",
      },
      {
        icon: Shield,
        label: "Control layer",
        text: "Payment-state control and scope change management.",
      },
    ],
  },
  {
    id: 6,
    name: "Prove",
    title: "Prove",
    description:
      "Retain immutable, source-linked audit records detailing every decision, version, sign-off, and event for oversight.",
    cards: [
      {
        icon: HelpCircle,
        label: "Enterprise question",
        text: "Can we prove compliance and audit history?",
      },
      {
        icon: Users,
        label: "What buyers do",
        text: "Access read-only oversight records and export reports.",
      },
      {
        icon: Shield,
        label: "Control layer",
        text: "Defensible records with source-linked evidence trail.",
      },
    ],
  },
] as const;

export default function EnterpriseSourcingLifecycle() {
  const [activeStage, setActiveStage] = useState(1);
  const currentData = STAGES.find((s) => s.id === activeStage) || STAGES[0];

  return (
    <section className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Header Section */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Governed sourcing lifecycle
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            How enterprise control follows the engagement.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Source, qualify, govern, engage, control and prove. Select a stage
            to see the question it answers and the control layer behind it.
          </p>
        </div>

        {/* Stepper Navigation */}
        <div className="relative mb-16">
          {/* Connecting line */}
          <div className="absolute top-5 left-8 right-8 h-[2px] bg-gray-200 hidden md:block z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
            {STAGES.map((stage) => {
              const isActive = stage.id === activeStage;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(stage.id)}
                  className="flex flex-col items-center text-center group focus:outline-none"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all mb-3 ${
                      isActive
                        ? "bg-[#0B6657] text-white shadow-md"
                        : "bg-white text-gray-700 border border-gray-300 group-hover:border-gray-400"
                    }`}
                  >
                    {stage.id}
                  </div>
                  <span
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#0E2430] font-bold"
                        : "text-gray-600 group-hover:text-[#0E2430]"
                    }`}
                  >
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Stage Card Container (#F7F8F5) */}
        <div className="bg-[#F7F8F5] rounded-3xl p-8 md:p-12 border border-gray-200/60 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left side: Stage Details */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <div className="flex items-center space-x-2 mb-3">
                <span className="w-5 h-[2px] bg-[#0B6657]" />
                <span className="text-xs font-semibold tracking-wide text-[#0B6657] uppercase">
                  Stage {currentData.id} of 6
                </span>
              </div>

              <h3 className="text-3xl font-bold text-[#0E2430] mb-4">
                {currentData.title}
              </h3>

              <p className="text-gray-600 text-base leading-relaxed">
                {currentData.description}
              </p>
            </div>

            {/* Right side: 3 White Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentData.cards.map((card, idx) => {
                const IconComp = card.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm flex flex-col items-start text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0B6657] text-white flex items-center justify-center mb-4">
                      <IconComp className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-xs font-semibold text-[#0B6657] uppercase mb-1">
                      {card.label}
                    </span>
                    <p className="text-sm font-medium text-[#0E2430] leading-snug">
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
