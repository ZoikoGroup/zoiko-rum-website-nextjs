"use client";

import React, { useState } from "react";
import Image from "next/image";

interface RelationshipEntity {
  id: string;
  label: string;
  description: string;
  doesntImply: string;
  badgeLabel: string;
}

const entities: RelationshipEntity[] = [
  {
    id: "operator",
    label: "ZoikoRum /operator",
    badgeLabel: "ZoikoRum / operator",
    description:
      "Marketplace, verification, contracting, governance, payment-workflow and engagement-record infrastructure.",
    doesntImply:
      "Underlying professional adviser; universal employer; professional regulator; guarantor of outcomes.",
  },
  {
    id: "provider",
    label: "Professional / firm",
    badgeLabel: "Professional / firm",
    description:
      "Underlying professional services, independent advice, regulated execution, deliverables and professional duty of care.",
    doesntImply:
      "Platform operator, payment rail operator, or universal fiduciary for third-party marketplace participants.",
  },
  {
    id: "buyer",
    label: "Buyer/requester",
    badgeLabel: "Buyer / requester",
    description:
      "Assesses suitability, selects professionals, approves scopes, signs contracts, and determines operational fit.",
    doesntImply:
      "Passive consumer exempt from evaluating professional qualifications or defining business needs.",
  },
  {
    id: "enterprise",
    label: "Enterprise organization",
    badgeLabel: "Enterprise organization",
    description:
      "Governance rules, procurement approval hierarchies, budget authorizations, and internal compliance standards.",
    doesntImply:
      "Direct party to individual independent engagements unless expressly executed as a contracting entity.",
  },
  {
    id: "authority",
    label: "External authority",
    badgeLabel: "External authority",
    description:
      "Statutory regulations, professional licensing boards, jurisdictional legal requirements, and court authority.",
    doesntImply:
      "Endorsement, partnership, or active administration of ZoikoRum marketplace operations.",
  },
];

export default function DisclaimerRelationshipModel() {
  const [activeEntityId, setActiveEntityId] = useState("operator");
  const activeEntity =
    entities.find((e) => e.id === activeEntityId) || entities[0];

  return (
    <section
      id="who-owns-what"
      className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — RELATIONSHIP MODEL
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Who owns what —{" "}
            <span className="text-[#0B6657]">and what that doesn&apos;t imply.</span>
          </h2>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Interactive Selector + Descriptions (7 cols) */}
          <div className="col-span-7 flex flex-col gap-6">
            {/* Tab Container */}
            <div className="bg-[#F3F2EE] rounded-2xl border border-gray-200/80 p-3 sm:p-4">
              <div className="grid grid-cols-2 gap-2">
                {entities.slice(0, 4).map((entity) => {
                  const isActive = activeEntityId === entity.id;
                  return (
                    <button
                      key={entity.id}
                      type="button"
                      onClick={() => setActiveEntityId(entity.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                        isActive
                          ? "bg-white text-[#0D1C27] shadow-sm"
                          : "text-[#5A6A78] hover:text-[#0D1C27] hover:bg-white/50"
                      }`}
                    >
                      {entity.label}
                    </button>
                  );
                })}
              </div>

              {/* 5th Button on its own line */}
              <div className="mt-2 pt-2 border-t border-gray-200/60">
                <button
                  type="button"
                  onClick={() => setActiveEntityId(entities[4].id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                    activeEntityId === entities[4].id
                      ? "bg-white text-[#0D1C27] shadow-sm"
                      : "text-[#5A6A78] hover:text-[#0D1C27] hover:bg-white/50"
                  }`}
                >
                  {entities[4].label}
                </button>
              </div>
            </div>

            {/* Description Paragraph */}
            <p className="text-sm sm:text-base text-[#0D1C27] font-medium leading-relaxed">
              {activeEntity.description}
            </p>

            {/* Doesn't Imply Callout Box */}
            <div className="bg-[#FBF0DE] border border-[#F1DCB6] rounded-2xl p-4 sm:p-5">
              <p className="text-xs sm:text-[13px] text-[#A26D24] leading-relaxed">
                <span className="font-bold mr-1.5">Doesn&apos;t imply:</span>
                {activeEntity.doesntImply}
              </p>
            </div>
          </div>

          {/* Right Column: Visual with pd4.png and floating pill (5 cols) */}
          <div className="col-span-5 relative flex items-center justify-center w-full">
            <div className="relative w-full rounded-3xl overflow-hidden shadow-lg aspect-[480/380] bg-gray-100">
              <Image
                src="/images/Professional-Disclaimer/pd4.png"
                alt="Individual working on laptop with stand"
                fill
                className="object-cover"
              />

              {/* Floating pill badge */}
              <div className="absolute left-5 bottom-5 bg-white/95 backdrop-blur-xs border border-gray-200/80 rounded-full px-3.5 py-1.5 shadow-md">
                <span className="text-[11px] font-bold text-[#0D1C27]">
                  {activeEntity.badgeLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — RELATIONSHIP MODEL
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Who owns what —{" "}
            <span className="text-[#0B6657]">and what that doesn&apos;t imply.</span>
          </h2>
        </div>

        {/* Tab Container */}
        <div className="bg-[#F3F2EE] rounded-2xl border border-gray-200/80 p-3 mb-4">
          <div className="grid grid-cols-2 gap-2">
            {entities.slice(0, 4).map((entity) => {
              const isActive = activeEntityId === entity.id;
              return (
                <button
                  key={entity.id}
                  type="button"
                  onClick={() => setActiveEntityId(entity.id)}
                  className={`p-2.5 rounded-xl text-[11px] font-semibold text-left transition-all leading-tight ${
                    isActive
                      ? "bg-white text-[#0D1C27] shadow-xs"
                      : "text-[#5A6A78]"
                  }`}
                >
                  {entity.label}
                </button>
              );
            })}
          </div>

          <div className="mt-2 pt-2 border-t border-gray-200/60">
            <button
              type="button"
              onClick={() => setActiveEntityId(entities[4].id)}
              className={`p-2.5 rounded-xl text-[11px] font-semibold text-left transition-all leading-tight ${
                activeEntityId === entities[4].id
                  ? "bg-white text-[#0D1C27] shadow-xs"
                  : "text-[#5A6A78]"
              }`}
            >
              {entities[4].label}
            </button>
          </div>
        </div>

        {/* Description Paragraph */}
        <p className="text-xs sm:text-[13px] text-[#0D1C27] font-medium leading-relaxed mb-4">
          {activeEntity.description}
        </p>

        {/* Doesn't Imply Callout Box */}
        <div className="bg-[#FBF0DE] border border-[#F1DCB6] rounded-2xl p-3.5 mb-5 shadow-2xs">
          <p className="text-[11px] text-[#A26D24] leading-relaxed">
            <span className="font-bold mr-1">Doesn&apos;t imply:</span>
            {activeEntity.doesntImply}
          </p>
        </div>

        {/* Mobile Image: pd23.png */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xs aspect-[350/220] bg-gray-100">
          <Image
            src="/images/Professional-Disclaimer/pd23.png"
            alt="Relationship visual representation"
            fill
            className="object-cover"
          />

          {/* Floating pill badge */}
          <div className="absolute left-4 bottom-4 bg-white/95 backdrop-blur-xs border border-gray-200/80 rounded-full px-3 py-1 shadow-xs">
            <span className="text-[10px] font-bold text-[#0D1C27]">
              {activeEntity.badgeLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
