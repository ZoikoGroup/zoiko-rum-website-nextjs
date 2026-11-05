"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface IssueRoute {
  id: string;
  issueText: string;
  routeLabel: string;
  routeDescription: string;
  routeHref: string;
}

const ISSUE_ROUTES: IssueRoute[] = [
  {
    id: "dispute",
    issueText: "Scope, delivery, acceptance or contested payment facts",
    routeLabel: "Dispute Resolution",
    routeDescription:
      "The issue is a contested engagement fact, not automatically misconduct.",
    routeHref: "/disputes",
  },
  {
    id: "verification",
    issueText: "Credential, identity or professional-standing mismatch",
    routeLabel: "Professional Verification",
    routeDescription:
      "The issue concerns credential provenance and factual record accuracy.",
    routeHref: "/verification",
  },
  {
    id: "reviews",
    issueText: "Review content or review-policy issue",
    routeLabel: "Reviews & Reputation",
    routeDescription:
      "The issue relates to marketplace feedback guidelines and review integrity.",
    routeHref: "/reviews",
  },
  {
    id: "safety",
    issueText: "Threat, harassment, impersonation or other safety concerns",
    routeLabel: "Report a Concern",
    routeDescription:
      "The issue involves conduct violations and safety incident reporting.",
    routeHref: "/safety",
  },
  {
    id: "security",
    issueText: "Security vulnerability or account compromise",
    routeLabel: "Responsible Disclosure",
    routeDescription:
      "The issue concerns platform security, access integrity, or vulnerability reports.",
    routeHref: "/security",
  },
  {
    id: "privacy",
    issueText: "Privacy right or data-handling question",
    routeLabel: "Privacy Center",
    routeDescription:
      "The issue relates to data governance, privacy rights, and information controls.",
    routeHref: "/privacy",
  },
  {
    id: "payment",
    issueText: "Funding, fee, refund, payout or payment state",
    routeLabel: "Payment Support",
    routeDescription:
      "The issue involves transactional states, escrow, and financial ledger records.",
    routeHref: "/pricing",
  },
  {
    id: "customer-help",
    issueText: "Ordinary product or account help",
    routeLabel: "Customer Support",
    routeDescription:
      "The issue is general navigational, account, or platform usage assistance.",
    routeHref: "/support",
  },
];

export default function WhereShouldIGoSection() {
  const [activeIssueId, setActiveIssueId] = useState<string>("dispute");

  const activeRoute =
    ISSUE_ROUTES.find((r) => r.id === activeIssueId) || ISSUE_ROUTES[0];

  return (
    <section
      id="where-to-go"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              WHERE SHOULD I GO?
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-3">
            Not every problem <br />
            <span className="text-[#0E5A44]">is a conduct issue.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-lg leading-relaxed">
            Choose your issue to reach the process that owns the outcome.
          </p>
        </div>

        {/* Main Grid: Left Issue List Cards, Right Image with Floating Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: 8 Selectable Issue Rows */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {ISSUE_ROUTES.map((route) => {
              const isActive = activeIssueId === route.id;

              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setActiveIssueId(route.id)}
                  className={`w-full p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left ${
                    isActive
                      ? "bg-white border-[#0E5A44] shadow-[0_4px_16px_#00000012] ring-1 ring-[#0E5A44]"
                      : "bg-white/70 border-black/10 hover:bg-white hover:border-black/20"
                  }`}
                >
                  {/* Issue Description Text */}
                  <span
                    className={`text-xs sm:text-sm font-medium leading-snug ${
                      isActive
                        ? "text-[#111827] font-semibold"
                        : "text-[#4B5563]"
                    }`}
                  >
                    {route.issueText}
                  </span>

                  {/* Route Target Badge Pill */}
                  <span
                    className={`px-3.5 py-1.5 rounded-xl text-[11px] font-mono font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#E6F4F1] text-[#0E5A44] border border-[#34D1BF]/40"
                        : "bg-black/5 text-[#6B7280] border border-black/10"
                    }`}
                  >
                    {route.routeLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Feature Image with Floating Active Route Card */}
          <div className="lg:col-span-5 relative min-h-[460px] sm:min-h-[520px] rounded-[32px] overflow-hidden flex flex-col justify-end">
            {/* Background Image using /images/ethics/14.png */}
            <Image
              src="/images/ethics/14.png"
              alt="Team discussing issue resolution routing in collaborative workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />

            {/* Dark Gradient Overlay for Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Floating Glassmorphism Active Destination Card */}
            <div className="relative z-10 m-6 bg-white/95 backdrop-blur-md rounded-[24px] p-6 border border-black/10 shadow-[0_8px_30px_#00000033] flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase">
                  GO TO
                </span>
                <h3 className="text-lg font-bold text-[#111827] tracking-tight">
                  {activeRoute.routeLabel}
                </h3>
                <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                  {activeRoute.routeDescription}
                </p>
              </div>

              <div>
                <Link
                  href={activeRoute.routeHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111827] hover:bg-black text-xs font-semibold text-white transition-colors cursor-pointer shadow-xs group"
                >
                  <span>Go to {activeRoute.routeLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
