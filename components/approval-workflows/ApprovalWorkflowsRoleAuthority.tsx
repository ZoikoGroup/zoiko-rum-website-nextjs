"use client";

import React from "react";
import Image from "next/image";

const roles = [
  {
    title: "Procurement Lead",
    image: "/images/approval-workflows/image (10).png",
    tags: [
      { label: "Initiate: Yes", variant: "teal" },
      { label: "Decide: SOW Scope", variant: "teal" },
    ],
    description: "Validates provider onboarding, master terms, and commercial rate card adherence.",
  },
  {
    title: "Budget Owner",
    image: "/images/approval-workflows/image (13).png",
    tags: [
      { label: "Initiate: Scope", variant: "teal" },
      { label: "Decide: Financial", variant: "teal" },
    ],
    description: "Authorizes department spend allocation and milestone payment milestones.",
  },
  {
    title: "Legal Counsel",
    image: "/images/approval-workflows/image (14).png",
    tags: [
      { label: "Initiate: No", variant: "gray" },
      { label: "Decide: Legal Terms", variant: "teal" },
    ],
    description: "Reviews indemnification, IP ownership, liability caps, and jurisdiction clauses.",
  },
  {
    title: "Workflow Admin",
    image: "/images/approval-workflows/image (19).png",
    tags: [
      { label: "Configure: Routes", variant: "teal" },
      { label: "Decide: None", variant: "orange" },
    ],
    description: "Sets up escalation rules and approval chains; strictly forbidden from voting on transactions.",
  },
];

export default function ApprovalWorkflowsRoleAuthority() {
  return (
    <section className="w-full bg-white py-24 border-b border-stone-200">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal uppercase tracking-widest">
              ROLE &amp; AUTHORITY MODEL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold   leading-[1.1] tracking-tight">
                Initiating isn’t approving. <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  Administering isn’t deciding.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal   leading-relaxed">
                Strict separation of responsibilities prevents governance erosion and unauthorized commitments across
                every engagement level.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Role Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roles.map((role, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl outline outline-1 outline-stone-300 overflow-hidden shadow-xs flex flex-col hover:shadow-md transition-shadow"
            >
              {/* Image Container */}
              <div className="relative w-full h-44 bg-stone-200 overflow-hidden">
                <Image
                  src={role.image}
                  alt={role.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                <div>
                  <h3 className="text-gray-900 text-base font-semibold   leading-6">
                    {role.title}
                  </h3>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {role.tags.map((tag, tIdx) => {
                      let badgeStyle = "bg-slate-200 border-slate-300 text-teal-800";
                      if (tag.variant === "orange") {
                        badgeStyle = "bg-orange-100 border-orange-200 text-orange-800";
                      } else if (tag.variant === "gray") {
                        badgeStyle = "bg-stone-100 border-stone-200 text-gray-600";
                      }

                      return (
                        <span
                          key={tIdx}
                          className={`px-2 py-0.5 border rounded-md text-xs font-normal leading-4 ${badgeStyle}`}
                        >
                          {tag.label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <p className="text-gray-600 text-xs sm:text-sm font-normal   leading-relaxed">
                  {role.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
