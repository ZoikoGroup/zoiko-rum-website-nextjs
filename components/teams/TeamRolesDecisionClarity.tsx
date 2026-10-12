"use client";

import React from "react";
import Image from "next/image";

const ROLE_ITEMS = [
  {
    title: "Workspace owner",
    description:
      "Manages membership and shared sourcing context, subject to account policy.",
    isHighlighted: true,
  },
  {
    title: "Requester / project lead",
    description:
      "Owns the need; edits the requirement, manages the shortlist, requests proposals.",
    isHighlighted: false,
  },
  {
    title: "Collaborator / evaluator",
    description:
      "Views permitted data, compares and adds notes. No formal approval unless separately authorized.",
    isHighlighted: false,
  },
  {
    title: "Budget approver & acceptance authority, where configured",
    description:
      "Shown with their pending state; the decision itself runs in Approval Workflows or Milestones.",
    isHighlighted: false,
  },
  {
    title: "Viewer",
    description: "Read-only. Sensitive fields masked by permission.",
    isHighlighted: false,
  },
  {
    title: "Professional or firm",
    description:
      "Sees buyer-approved context and their own action items, never your internal notes.",
    isHighlighted: false,
  },
] as const;

export default function TeamRolesDecisionClarity() {
  return (
    <section className="relative w-full bg-[#0E2430] text-white px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content & Roles List */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Section Header */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#63D6A6]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#63D6A6] uppercase">
              Roles & decision clarity
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-white mb-4">
            Collaboration is visible. Authority stays explicit.
          </h2>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10">
            Being a requester, collaborator or evaluator never silently grants
            budget approval, contract approval, acceptance authority or payment
            authority.
          </p>

          {/* Roles List */}
          <div className="w-full flex flex-col gap-4">
            {ROLE_ITEMS.map((item, index) => {
              if (item.isHighlighted) {
                return (
                  <div
                    key={index}
                    className="w-full bg-[#162F3E]/80 border border-[#63D6A6]/40 rounded-2xl p-6 shadow-sm flex flex-col items-start text-left"
                  >
                    <h3 className="font-bold text-base text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  className="w-full flex flex-col items-start text-left py-2 px-1"
                >
                  <h3 className="font-bold text-base text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="lg:col-span-6 flex items-center justify-center w-full">
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden">
            <Image
              src="/images/teams/4.png"
              alt="Roles and decision clarity illustration showing team collaboration workspaces and explicit authority boundaries"
              fill
              className="object-cover"
              sizes="(max-w-7xl) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
