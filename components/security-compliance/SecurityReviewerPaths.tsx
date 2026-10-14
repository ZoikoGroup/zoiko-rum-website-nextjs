"use client";

import React, { useState } from "react";

interface RolePath {
  roleNumber: number;
  label: string;
  title: string;
  description: string;
  questions: string;
  recommendedPath: string;
  goodToKnow: string;
}

const ROLES: RolePath[] = [
  {
    roleNumber: 1,
    label: "Security reviewer",
    title: "Security reviewer",
    description:
      "Evaluating platform access controls and how issues are handled.",
    questions:
      "How is access controlled? Where is the evidence? How are issues reported?",
    recommendedPath:
      "Security Overview → Responsible Disclosure → Security Review, or Enterprise Access.",
    goodToKnow: "Restricted material requires authorization.",
  },
  {
    roleNumber: 2,
    label: "Privacy / legal",
    title: "Privacy / legal",
    description:
      "Reviewing data handling, privacy disclosures and jurisdictional boundaries.",
    questions:
      "What data is retained? How are marketplace and operational records separated?",
    recommendedPath:
      "Data Protection → Privacy Center → Due Diligence Pack.",
    goodToKnow: "Jurisdiction-specific disclosures are published where applicable.",
  },
  {
    roleNumber: 3,
    label: "Procurement / risk",
    title: "Procurement / risk",
    description:
      "Assessing contract governance, approval authority and vendor risk controls.",
    questions:
      "How are approval chains enforced? Are engagement records audit-ready?",
    recommendedPath:
      "Governance Model → Contract Controls → Enterprise Procurement Pack.",
    goodToKnow: "Configurable approval workflows support corporate compliance.",
  },
  {
    roleNumber: 4,
    label: "Buyer",
    title: "Buyer",
    description:
      "Finding, contracting and paying verified global professionals with escrow protection.",
    questions:
      "What are the platform fees? How does milestone payment protection work?",
    recommendedPath:
      "Pricing Plans → How It Works → Escrow Protection.",
    goodToKnow: "Start free on Essentials, or equip teams with Business governance.",
  },
  {
    roleNumber: 5,
    label: "Professional / firm",
    title: "Professional / firm",
    description:
      "Joining the elite talent network, verifying credentials and managing engagements.",
    questions:
      "How is my profile vetted? Are there seller commissions?",
    recommendedPath:
      "Become a Professional → Trust Profile → Verification Process.",
    goodToKnow: "No seller-side commission in the proposed launch market.",
  },
  {
    roleNumber: 6,
    label: "Existing customer",
    title: "Existing customer",
    description:
      "Checking real-time service uptime, account support and platform updates.",
    questions:
      "Is the platform operating normally? How do I get technical assistance?",
    recommendedPath:
      "Service Status → Help Center → Customer Support.",
    goodToKnow: "Status system provides real-time authoritative availability.",
  },
  {
    roleNumber: 7,
    label: "Security researcher",
    title: "Security researcher",
    description:
      "Reviewing coordinated vulnerability disclosures and responsible reporting guidelines.",
    questions:
      "What is the disclosure policy? Where do I report vulnerabilities?",
    recommendedPath:
      "Responsible Disclosure Policy → Security Intake Route.",
    goodToKnow: "Reports are handled according to coordinated disclosure standards.",
  },
];

export default function SecurityReviewerPaths() {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);
  const current = ROLES[activeRoleIndex];

  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Reviewer paths
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-2">
          Where your role should look next.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-12">
          Choose your role to see the questions it usually asks and the recommended route.
        </p>

        {/* Timeline Stepper for 7 Roles */}
        <div className="relative mb-10 max-w-5xl mx-auto overflow-x-auto pb-4 no-scrollbar">
          <div className="min-w-[680px] relative">
            {/* Connecting Horizontal Line */}
            <div className="absolute top-[18px] left-[5%] right-[5%] h-[2px] bg-gray-200 -z-0" />

            {/* Stepper items */}
            <div className="relative z-10 flex items-center justify-between">
              {ROLES.map((r, idx) => {
                const isActive = idx === activeRoleIndex;
                return (
                  <button
                    key={r.roleNumber}
                    type="button"
                    onClick={() => setActiveRoleIndex(idx)}
                    className="flex flex-col items-center group cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                        isActive
                          ? "bg-[#0B6657] text-white shadow-md ring-4 ring-[#0B6657]/15"
                          : "bg-white text-[#5A6A78] border border-gray-300 hover:border-[#0B6657] hover:text-[#0D1C27]"
                      }`}
                    >
                      {r.roleNumber}
                    </div>
                    <span
                      className={`text-xs mt-2 font-semibold transition-colors text-center max-w-[90px] ${
                        isActive
                          ? "text-[#0D1C27]"
                          : "text-[#5A6A78] group-hover:text-[#0D1C27]"
                      }`}
                    >
                      {r.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Role Content Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-gray-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3.5 h-[2px] bg-[#0B6657]" />
              <span className="text-xs font-bold text-[#0B6657] tracking-wider uppercase">
                Role {current.roleNumber} of 7
              </span>
            </div>

            <h3 className="text-2xl sm:text-[28px] font-bold text-[#0D1C27] mb-2.5">
              {current.title}
            </h3>

            <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Right Column: 3 Mini Boxes (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Box 1: Your questions */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[110px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                Your questions
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-relaxed">
                {current.questions}
              </p>
            </div>

            {/* Box 2: Recommended path */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[110px]">
              <span className="text-[11px] font-bold text-[#0B6657] mb-1.5 uppercase tracking-wide">
                Recommended path
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-relaxed">
                {current.recommendedPath}
              </p>
            </div>

            {/* Box 3: Good to know */}
            <div className="bg-[#F8FAF9] rounded-2xl p-4 border border-gray-100 flex flex-col justify-start min-h-[110px]">
              <span className="text-[11px] font-bold text-[#B45309] mb-1.5 uppercase tracking-wide">
                Good to know
              </span>
              <p className="text-xs text-[#2C3E4D] font-medium leading-relaxed">
                {current.goodToKnow}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
