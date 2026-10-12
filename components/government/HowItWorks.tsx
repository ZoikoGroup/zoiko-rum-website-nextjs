"use client";

import React, { useState } from "react";
import { Building2, Briefcase, Shield } from "lucide-react";

const STAGES = [
  {
    id: 1,
    name: "Define need",
    title: "Define need",
    description:
      "Capture the outcome, service need, context and the requirements your organization has configured.",
    roles: [
      {
        icon: Building2,
        title: "Public-sector team",
        description:
          "Capture outcome, service need, context and configured requirements.",
      },
      {
        icon: Briefcase,
        title: "Professional or firm",
        description: "Publishes services, capabilities and relevant evidence.",
      },
      {
        icon: Shield,
        title: "ZoikoRum",
        description:
          "Structures the need without inventing statutory procurement steps.",
      },
    ],
  },
  {
    id: 2,
    name: "Source",
    title: "Source professionals",
    description:
      "Identify and invite vetted professional expertise matching your configured criteria and review parameters.",
    roles: [
      {
        icon: Building2,
        title: "Public-sector team",
        description:
          "Review matched capability profiles and issue structured requirements.",
      },
      {
        icon: Briefcase,
        title: "Professional or firm",
        description:
          "Respond to requirements with verified credentials and proposals.",
      },
      {
        icon: Shield,
        title: "ZoikoRum",
        description:
          "Facilitates controlled matching without compromising independence.",
      },
    ],
  },
  {
    id: 3,
    name: "Evaluate",
    title: "Evaluate proposals",
    description:
      "Assess responses against predefined criteria with clear role-based approvals and audit trails.",
    roles: [
      {
        icon: Building2,
        title: "Public-sector team",
        description: "Conduct structured evaluations and record justification.",
      },
      {
        icon: Briefcase,
        title: "Professional or firm",
        description:
          "Provide clarifying details and requested compliance documentation.",
      },
      {
        icon: Shield,
        title: "ZoikoRum",
        description:
          "Maintain immutable logs of evaluation steps and reviewer actions.",
      },
    ],
  },
  {
    id: 4,
    name: "Authorize",
    title: "Authorize engagement",
    description:
      "Establish formal agreements and obtain required sign-offs before work commences.",
    roles: [
      {
        icon: Building2,
        title: "Public-sector team",
        description:
          "Execute approvals and bind contractual terms to defined budgets.",
      },
      {
        icon: Briefcase,
        title: "Professional or firm",
        description:
          "Accept engagement terms and confirm resource availability.",
      },
      {
        icon: Shield,
        title: "ZoikoRum",
        description:
          "Ensure explicit authority roles are respected and recorded.",
      },
    ],
  },
  {
    id: 5,
    name: "Engage",
    title: "Manage engagement",
    description:
      "Track milestones, deliverables, and changes throughout the active delivery lifecycle.",
    roles: [
      {
        icon: Building2,
        title: "Public-sector team",
        description:
          "Monitor milestone completion and review milestone deliverables.",
      },
      {
        icon: Briefcase,
        title: "Professional or firm",
        description:
          "Deliver required outputs and submit milestone progress updates.",
      },
      {
        icon: Shield,
        title: "ZoikoRum",
        description:
          "Keep milestones, changes, and payment states reliably connected.",
      },
    ],
  },
  {
    id: 6,
    name: "Evidence & oversight",
    title: "Evidence & oversight",
    description:
      "Retain comprehensive audit records linking decisions back to source documentation.",
    roles: [
      {
        icon: Building2,
        title: "Public-sector team",
        description:
          "Access complete engagement histories for internal audit and reporting.",
      },
      {
        icon: Briefcase,
        title: "Professional or firm",
        description:
          "Verify record integrity and completed service attestations.",
      },
      {
        icon: Shield,
        title: "ZoikoRum",
        description:
          "Provide secure traceability for all significant decisions and changes.",
      },
    ],
  },
] as const;

export default function HowItWorks() {
  const [activeStage, setActiveStage] = useState(1);
  const currentData = STAGES.find((s) => s.id === activeStage) || STAGES[0];

  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Header Section */}
        <div className="max-w-3xl mb-12 flex flex-col items-start text-left">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#2E6945]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#2E6945] uppercase">
              How it works
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430] mb-4">
            From a defined need to evidence and oversight.
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Select a stage to see what your team does, what the professional or
            firm does, and what ZoikoRum is responsible for.
          </p>
        </div>

        {/* Stepper Navigation */}
        <div className="relative mb-16">
          {/* Connecting line */}
          <div className="absolute top-5 left-8 right-8 h-[2px] bg-gray-300 hidden md:block z-0" />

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

        {/* Main Stage Content Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200/80 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left side: Stage Info */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <div className="flex items-center space-x-2 mb-3">
                <span className="w-5 h-[2px] bg-[#2E6945]" />
                <span className="text-xs font-semibold tracking-wide text-[#2E6945] uppercase">
                  Stage {currentData.id} of 6
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#0E2430] mb-4">
                {currentData.title}
              </h3>

              <p className="text-gray-600 text-base leading-relaxed">
                {currentData.description}
              </p>
            </div>

            {/* Right side: 3 Role Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentData.roles.map((role, idx) => {
                const IconComp = role.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#F3F4F0] rounded-2xl p-6 border border-gray-200/60 flex flex-col items-start text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0B6657] text-white flex items-center justify-center mb-4">
                      <IconComp className="w-5 h-5 stroke-[2]" />
                    </div>
                    <h4 className="font-bold text-sm text-[#0E2430] mb-2">
                      {role.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {role.description}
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
