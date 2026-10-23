"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface PrivacyNoticeCard {
  id: string;
  title: string;
  badges: string[];
  description: string;
  linkText?: string;
  href?: string;
  imageSrc: string;
  imageAlt: string;
  statusBadge: string;
  statusType:
    | "current"
    | "superseded"
    | "region"
    | "translation"
    | "unavailable";
  shownCondition?: string;
}

type NoticeStateFilter =
  | "Current"
  | "Superseded"
  | "Region-specific"
  | "Translation pending"
  | "Source unavailable";

const NOTICE_CARDS: PrivacyNoticeCard[] = [
  {
    id: "privacy-policy",
    title: "[Privacy Policy — approved title]",
    badges: [
      "Audience: [Account users]",
      "Entity: [Source-defined]",
      "Version [n] · effective [date]",
    ],
    description: "The current approved notice for this audience and entity.",
    linkText: "Read Privacy Policy →",
    href: "/privacy/policy",
    imageSrc: "/images/priv/8.png",
    imageAlt: "Overhead view of person writing and reviewing privacy policy",
    statusBadge: "Current",
    statusType: "current",
  },
  {
    id: "cookie-policy",
    title: "[Cookie Policy — approved title]",
    badges: ["Audience: [Website visitors]", "Version [n] · effective [date]"],
    description:
      "Cookies and similar technologies — categories defined by the authoritative policy.",
    linkText: "Read Cookie Policy →",
    href: "/privacy/cookie-policy",
    imageSrc: "/images/priv/9.png",
    imageAlt:
      "Architecture and workspace setting representing cookie technology scope",
    statusBadge: "Current",
    statusType: "current",
  },
  {
    id: "professional-notice",
    title: "[Professional notice — if approved]",
    shownCondition: "Shown only if it exists",
    badges: ["Audience: [Professionals]"],
    description:
      "Audience-specific notices appear only when the legal owner publishes them — never invented.",
    imageSrc: "/images/priv/10.png",
    imageAlt: "Professionals working at desks in open workspace",
    statusBadge: "Current",
    statusType: "current",
  },
] as const;

const FILTERS: NoticeStateFilter[] = [
  "Current",
  "Superseded",
  "Region-specific",
  "Translation pending",
  "Source unavailable",
];

export default function CurrentPrivacyNotices() {
  const [activeFilter, setActiveFilter] =
    useState<NoticeStateFilter>("Current");

  return (
    <section
      id="current-privacy-notices"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CURRENT PRIVACY NOTICES
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Read the current privacy <br />
              notice <span className="text-[#0E5A44]">for your context.</span>
            </h2>
          </div>

          {/* Top Right Description & Notice State Selector */}
          <div className="flex flex-col gap-4 max-w-md">
            <p className="text-xs sm:text-sm text-[#6B7280] font-normal leading-relaxed">
              Notices can differ by product, entity, audience or region. We show
              the current approved source and its scope — not copied legal text.
              Preview the notice states:
            </p>

            {/* Filter Pills Container */}
            <div className="bg-[#F2EFE9] p-2 rounded-2xl border border-black/10 flex flex-wrap gap-1.5">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`text-xs font-mono font-medium py-1.5 px-3 rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? "bg-white text-[#111827] shadow-2xs font-bold border border-black/10"
                        : "text-[#6B7280] hover:text-[#111827]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: List of Notice Cards */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {NOTICE_CARDS.map((notice) => (
              <div
                key={notice.id}
                className="bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col sm:flex-row items-stretch min-h-[160px]"
              >
                {/* Image Side Banner */}
                <div className="relative w-full sm:w-44 shrink-0 bg-gray-100 min-h-[140px] sm:min-h-full">
                  <Image
                    src={notice.imageSrc}
                    alt={notice.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 176px"
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Card Main Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  {/* Top Bar inside Card */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                      {notice.title}
                    </h3>

                    {/* Right Tag / Badge */}
                    {notice.shownCondition ? (
                      <span className="text-[10px] font-mono text-[#6B7280] px-3 py-1 rounded-full border border-black/10 self-start sm:self-auto">
                        {notice.shownCondition}
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5 self-start sm:self-auto">
                        {notice.statusBadge}
                      </span>
                    )}
                  </div>

                  {/* Metadata Tags Row */}
                  <div className="flex flex-wrap items-center gap-2">
                    {notice.badges.map((badge, idx) => (
                      <span
                        key={idx}
                        className="text-[10.5px] font-mono text-[#4B5563] bg-[#FCFBF9] border border-black/10 px-2.5 py-1 rounded-md"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                    {notice.description}
                  </p>

                  {/* Action Link (if present) */}
                  {notice.linkText && notice.href && (
                    <div className="pt-1">
                      <Link
                        href={notice.href}
                        className="text-xs font-mono font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors inline-flex items-center gap-1"
                      >
                        {notice.linkText}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: "NEVER" Boundary Callout Card */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                NEVER
              </span>
              <p className="text-xs text-[#374151] leading-relaxed font-normal">
                infer legal residence from your IP, machine-translate legal text
                as authoritative, or silently serve an obsolete notice as
                current.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
