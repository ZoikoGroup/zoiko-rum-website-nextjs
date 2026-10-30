"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

interface AudienceView {
  id: string;
  tabLabel: string;
  badgeLabel: string;
  description: string;
  points: string[];
  ctaText: string;
  ctaHref: string;
  imageAlt: string;
}

const AUDIENCE_VIEWS: AudienceView[] = [
  {
    id: "buyers",
    tabLabel: "Buyers",
    badgeLabel: "Buyers",
    description:
      "Understand what a trust signal, approval or payment state actually means — and where it comes from.",
    points: [
      "Verification is a scoped input, not an approval",
      "Approvals come from the applicable authority",
      "Records stay permissioned and traceable",
    ],
    ctaText: "Find Professionals",
    ctaHref: "/professionals",
    imageAlt:
      "Buyer reviewing engagement trust signals and verification status",
  },
  {
    id: "professionals-firms",
    tabLabel: "Professionals & firms",
    badgeLabel: "Professionals & firms",
    description:
      "Understand how your professional truth, verified credentials and deliverables map across client engagements.",
    points: [
      "Credentials stay with your professional profile domain",
      "Engagement controls are scoped per project",
      "Audit records remain verifiable without duplication",
    ],
    ctaText: "Explore Professional Standards",
    ctaHref: "/professionals/standards",
    imageAlt: "Professional verifying credentials and project milestones",
  },
  {
    id: "enterprise-procurement",
    tabLabel: "Enterprise & procurement",
    badgeLabel: "Enterprise & procurement",
    description:
      "Align enterprise governance policies, approvals, and legal constraints with structured marketplace workflows.",
    points: [
      "Organization policies remain distinct from marketplace baselines",
      "Approvals require designated accountable authorities",
      "Procurement records maintain immutable audit trails",
    ],
    ctaText: "Explore Enterprise Access",
    ctaHref: "/enterprise",
    imageAlt:
      "Enterprise procurement lead analyzing governance and policy compliance",
  },
  {
    id: "legal-compliance",
    tabLabel: "Legal & compliance",
    badgeLabel: "Legal & compliance",
    description:
      "Ensure jurisdictional context, safe failure boundaries, and audit provenance are strictly maintained.",
    points: [
      "Unknown and unavailable states fail safe",
      "Provenance stays attached to the owning source domain",
      "Regulatory boundaries protect least-privilege evidence access",
    ],
    ctaText: "View Trust & Security",
    ctaHref: "/trust",
    imageAlt:
      "Legal and compliance officer reviewing jurisdictional audit logs",
  },
  {
    id: "finance",
    tabLabel: "Finance",
    badgeLabel: "Finance",
    description:
      "Verify payment states, escrow conditions, and commercial milestones with transparent audit provenance.",
    points: [
      "Funding and payment states tie directly to verified milestones",
      "Escrow and financial handoffs follow explicit approval flows",
      "Financial records maintain strict transactional traceability",
    ],
    ctaText: "View Fees & Billing",
    ctaHref: "/pricing",
    imageAlt:
      "Finance manager reviewing payment states and milestone escrow records",
  },
];

export default function AudienceViewsSection() {
  const [activeTabId, setActiveTabId] = useState<string>("buyers");

  const activeView =
    AUDIENCE_VIEWS.find((v) => v.id === activeTabId) || AUDIENCE_VIEWS[0];

  return (
    <section
      id="audience-views"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              AUDIENCE VIEWS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            What governance <br />
            means <span className="text-[#0E5A44]">for you.</span>
          </h2>
        </div>

        {/* Main Grid: Left Tabs & Content, Right Feature Image Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Tab List & Active Audience Info */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Tabs Bar */}
            <div className="bg-[#EFECE5] p-1.5 rounded-2xl flex items-center gap-1 overflow-x-auto no-scrollbar border border-black/10">
              {AUDIENCE_VIEWS.map((view) => {
                const isActive = activeTabId === view.id;

                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveTabId(view.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-white text-[#111827] font-bold shadow-xs border border-black/10"
                        : "text-[#4B5563] hover:text-[#111827] hover:bg-white/50"
                    }`}
                  >
                    {view.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Active Audience Description */}
            <p className="text-sm sm:text-base text-[#111827] font-medium leading-relaxed">
              {activeView.description}
            </p>

            {/* Bullet Points List Box */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-black/10 flex flex-col gap-4">
              {activeView.points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E6F4F1] border border-[#34D1BF]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#0E5A44]" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div>
              <Link
                href={activeView.ctaHref}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#111827] hover:bg-black text-xs font-semibold text-white transition-colors cursor-pointer shadow-xs"
              >
                {activeView.ctaText}
              </Link>
            </div>
          </div>

          {/* Right Column: Feature Image Container using /images/gov/13.png */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[440px] rounded-[32px] overflow-hidden bg-gray-900 border border-black/10 shadow-[0_4px_20px_#0000001A]">
            <Image
              src="/images/gov/13.png"
              alt={activeView.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-opacity duration-300"
              priority
            />

            {/* Floating Badge on Bottom-Left of Image */}
            <div className="absolute bottom-6 left-6 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-black/10 shadow-md">
              <span className="text-xs font-mono font-bold text-[#111827] uppercase">
                {activeView.badgeLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
