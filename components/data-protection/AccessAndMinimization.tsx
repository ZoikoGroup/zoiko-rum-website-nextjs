"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface ViewerRole {
  id: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
  accessMatrix: {
    category: string;
    subtitle: string;
    status: string;
    badgeType: "visible" | "no-access" | "approved-summary" | "full-access";
  }[];
}

interface MinimizationRule {
  text: string;
}

const VIEWER_ROLES: ViewerRole[] = [
  {
    id: "public-visitor",
    label: "Public visitor",
    imageSrc: "/images/data/4.png",
    imageAlt: "Team working in an open office setting viewed by public visitor",
    accessMatrix: [
      {
        category: "Public profile fields",
        subtitle: "Marketplace projection",
        status: "Visible",
        badgeType: "visible",
      },
      {
        category: "Engagement records",
        subtitle: "Contracts, milestones, messages",
        status: "No access",
        badgeType: "no-access",
      },
      {
        category: "Organization data",
        subtitle: "Org settings, members, approvals",
        status: "No access",
        badgeType: "no-access",
      },
      {
        category: "Verification evidence",
        subtitle: "Raw identity/credential documents",
        status: "Approved summary only",
        badgeType: "approved-summary",
      },
      {
        category: "Payment references",
        subtitle: "Masked payment & payout references",
        status: "No access",
        badgeType: "no-access",
      },
    ],
  },
  {
    id: "engagement-participant",
    label: "Engagement participant",
    imageSrc: "/images/data/4.png",
    imageAlt: "Engagement participants reviewing project details together",
    accessMatrix: [
      {
        category: "Public profile fields",
        subtitle: "Marketplace projection",
        status: "Visible",
        badgeType: "visible",
      },
      {
        category: "Engagement records",
        subtitle: "Contracts, milestones, messages",
        status: "Full access",
        badgeType: "full-access",
      },
      {
        category: "Organization data",
        subtitle: "Org settings, members, approvals",
        status: "No access",
        badgeType: "no-access",
      },
      {
        category: "Verification evidence",
        subtitle: "Raw identity/credential documents",
        status: "Approved summary only",
        badgeType: "approved-summary",
      },
      {
        category: "Payment references",
        subtitle: "Masked payment & payout references",
        status: "Contextual access",
        badgeType: "approved-summary",
      },
    ],
  },
  {
    id: "organization-admin",
    label: "Organization admin",
    imageSrc: "/images/data/4.png",
    imageAlt: "Organization administrator configuring team permissions",
    accessMatrix: [
      {
        category: "Public profile fields",
        subtitle: "Marketplace projection",
        status: "Visible",
        badgeType: "visible",
      },
      {
        category: "Engagement records",
        subtitle: "Contracts, milestones, messages",
        status: "Org scope access",
        badgeType: "full-access",
      },
      {
        category: "Organization data",
        subtitle: "Org settings, members, approvals",
        status: "Full access",
        badgeType: "full-access",
      },
      {
        category: "Verification evidence",
        subtitle: "Raw identity/credential documents",
        status: "Approved summary only",
        badgeType: "approved-summary",
      },
      {
        category: "Payment references",
        subtitle: "Masked payment & payout references",
        status: "Org scope access",
        badgeType: "approved-summary",
      },
    ],
  },
  {
    id: "specialist-reviewer",
    label: "Specialist reviewer",
    imageSrc: "/images/data/4.png",
    imageAlt:
      "Specialist reviewer examining raw verification evidence securely",
    accessMatrix: [
      {
        category: "Public profile fields",
        subtitle: "Marketplace projection",
        status: "Visible",
        badgeType: "visible",
      },
      {
        category: "Engagement records",
        subtitle: "Contracts, milestones, messages",
        status: "No access",
        badgeType: "no-access",
      },
      {
        category: "Organization data",
        subtitle: "Org settings, members, approvals",
        status: "No access",
        badgeType: "no-access",
      },
      {
        category: "Verification evidence",
        subtitle: "Raw identity/credential documents",
        status: "Verification scope only",
        badgeType: "full-access",
      },
      {
        category: "Payment references",
        subtitle: "Masked payment & payout references",
        status: "No access",
        badgeType: "no-access",
      },
    ],
  },
] as const;

const MINIMIZATION_RULES: MinimizationRule[] = [
  { text: "Prefer a reference to an existing record over a new upload." },
  {
    text: "If an upload is required, say why, who sees it and how it's handled.",
  },
  { text: "Raw uploads never flow into general analytics or logs." },
  { text: "When a safer specialist route exists, stop and route there." },
] as const;

export default function AccessAndMinimization() {
  const [activeRoleId, setActiveRoleId] = useState<string>("public-visitor");

  const activeRole =
    VIEWER_ROLES.find((role) => role.id === activeRoleId) || VIEWER_ROLES[0];

  return (
    <section
      id="access-and-visibility"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Section: Who can see data depends on the context */}
        <div className="flex flex-col gap-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  ACCESS & VISIBILITY
                </span>
              </div>

              <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
                Who can see data <br />
                <span className="text-[#0E5A44]">depends on the context.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
              Choose a viewer to see what they can access. Authorization belongs
              on the server, not in hidden interface controls.
            </p>
          </div>

          {/* Viewer Role Switcher & Access Matrix Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Role Picker Buttons + Context Image */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Role Picker Buttons Grid */}
              <div className="bg-[#EFECE6] p-2 rounded-2xl border border-black/10 grid grid-cols-2 gap-2">
                {VIEWER_ROLES.map((role) => {
                  const isActive = role.id === activeRoleId;

                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setActiveRoleId(role.id)}
                      className={`text-xs font-mono font-semibold py-2.5 px-3 rounded-xl transition-all cursor-pointer text-center ${
                        isActive
                          ? "bg-white text-[#111827] border border-black/10 shadow-2xs"
                          : "text-[#6B7280] hover:text-[#111827]"
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>

              {/* Context Preview Image Card */}
              <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 group">
                <Image
                  src={activeRole.imageSrc}
                  alt={activeRole.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col items-start">
                  <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest">
                    VIEWING AS
                  </span>
                  <span className="text-base font-bold text-white">
                    {activeRole.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Access Matrix Card */}
            <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden">
              <div className="divide-y divide-black/10">
                {activeRole.accessMatrix.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 flex items-center justify-between gap-4 hover:bg-[#FCFBF9] transition-colors"
                  >
                    <div className="flex flex-col gap-0.5">
                      <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                        {item.category}
                      </h3>
                      <p className="text-[10.5px] font-mono text-[#6B7280]">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Badge Pill */}
                    {item.badgeType === "visible" && (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5 shrink-0">
                        {item.status}
                      </span>
                    )}

                    {item.badgeType === "full-access" && (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5 shrink-0">
                        {item.status}
                      </span>
                    )}

                    {item.badgeType === "approved-summary" && (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#F6F4EF] text-[#374151] border border-black/10 shrink-0">
                        {item.status}
                      </span>
                    )}

                    {item.badgeType === "no-access" && (
                      <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-gray-100 text-[#9CA3AF] border border-black/5 shrink-0">
                        {item.status}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Table Note */}
              <div className="p-4 bg-[#FCFBF9] border-t border-black/10">
                <p className="text-[10.5px] font-mono text-[#6B7280]">
                  Illustrative visibility model. Hidden data is hidden without
                  revealing that it exists.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner Section: Minimization & Purpose */}
        <div className="relative overflow-hidden rounded-[32px] border border-black/10 shadow-lg">
          <div className="relative min-h-[440px] sm:min-h-[460px]">
            {/* Background Image */}
            <Image
              src="/images/data/5.png"
              alt="Team members reviewing project documentation with laptops and blueprints"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Dark Gradient Overlay */}

            {/* Banner Content Container */}
            <div className="relative z-10 flex min-h-[440px] sm:min-h-[460px] flex-col lg:flex-row lg:items-center justify-between gap-8 p-6 sm:p-12 lg:p-14">
              {/* Left Column: Heading & Paragraph */}
              <div className="flex flex-col items-start max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    MINIMIZATION & PURPOSE
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.08] tracking-tight text-white mb-4">
                  Use only <br />
                  the data <span className="text-[#9ED6CF]">the</span> <br />
                  <span className="text-[#9ED6CF]">workflow needs.</span>
                </h2>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-md">
                  Where the product can reference an existing authoritative
                  record, it shouldn&apos;t ask you to upload the same sensitive
                  evidence again. Restricted information stays in the specialist
                  workflow that owns it.
                </p>
              </div>

              {/* Right Column: Glassmorphism Minimization Guidelines Stack */}
              <div className="flex flex-col gap-3 w-full lg:max-w-md">
                {MINIMIZATION_RULES.map((rule, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/40 p-3.5 backdrop-blur-md"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#9ED6CF] stroke-[3]" />
                    </div>
                    <p className="text-xs text-gray-200 font-medium leading-relaxed">
                      {rule.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
