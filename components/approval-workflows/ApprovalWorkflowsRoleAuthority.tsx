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
    image: "/images/approval-workflows/image (14).png",
    tags: [
      { label: "Initiate: Scope", variant: "teal" },
      { label: "Decide: Financial", variant: "teal" },
    ],
    description: "Authorizes department spend allocation and milestone payment milestones.",
  },
  {
    title: "Legal Counsel",
    image: "/images/approval-workflows/image (19).png",
    tags: [
      { label: "Initiate: No", variant: "gray" },
      { label: "Decide: Legal Terms", variant: "teal" },
    ],
    description: "Governs indemnification, IP ownership, liability caps, and non-standard terms.",
  },
  {
    title: "Workflow Admin",
    image: "/images/approval-workflows/image (13).png",
    tags: [
      { label: "Configure: Routes", variant: "teal" },
      { label: "Decide: None", variant: "rose" },
    ],
    description: "Maintains organizational route templates without granting business approval power.",
  },
];

export default function ApprovalWorkflowsRoleAuthority() {
  return (
    <section className="w-full bg-white py-24 border-t border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-12">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              ROLE &amp; AUTHORITY MODEL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                Initiating isn’t approving. <br />
                <span className="font-['Instrument_Serif'] font-normal italic">
                  Administering isn’t deciding.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6 pb-[0.63px]">
                Strict separation of responsibilities prevents governance erosion and
                unauthorized commitments.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Role Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {roles.map((role, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 overflow-hidden flex flex-col justify-start items-start"
            >
              {/* Image Container */}
              <div className="relative w-full h-40 bg-stone-300 overflow-hidden shrink-0">
                <Image
                  src={role.image}
                  alt={role.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="w-full p-4.5 sm:p-5 flex flex-col justify-between flex-1 gap-2.5">
                <div className="flex flex-col gap-2">
                  <div className="text-gray-900 text-base font-semibold font-['Geist'] leading-6">
                    {role.title}
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {role.tags.map((tag, tIdx) => {
                      let badgeStyle = "bg-slate-200 outline-slate-300 text-teal-800";
                      if (tag.variant === "rose") {
                        badgeStyle = "bg-rose-100 outline-red-200 text-orange-800";
                      } else if (tag.variant === "gray") {
                        badgeStyle = "bg-white outline-stone-300 text-gray-600";
                      }

                      return (
                        <span
                          key={tIdx}
                          className={`px-2 pt-[3px] pb-1 rounded-md outline outline-1 outline-offset-[-1px] text-xs font-normal font-['Geist_Mono'] leading-4 tracking-tight ${badgeStyle}`}
                        >
                          {tag.label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="text-gray-600 text-sm font-normal font-['Geist'] leading-5 pt-1">
                  {role.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

