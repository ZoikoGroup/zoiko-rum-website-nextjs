"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SensitiveCard {
  tag: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

interface IssueRouterCard {
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SENSITIVE_CARDS: SensitiveCard[] = [
  {
    tag: "VERIFICATION",
    title: "Identity & credential evidence",
    description: "Never public by default; only an approved summary appears.",
    linkText: "Verification →",
    href: "/verification",
    imageSrc: "/images/data/10.png",
    imageAlt:
      "Individual representing verified identity and credential evidence",
  },
  {
    tag: "DISPUTES & EVIDENCE",
    title: "Case material & reporter identity",
    description: "Restricted to the case workflow.",
    linkText: "Dispute Resolution →",
    href: "/disputes/resolution",
    imageSrc: "/images/data/11.png",
    imageAlt:
      "Workspace representing dispute case material and reporter identity",
  },
  {
    tag: "PAYMENTS",
    title: "Financial credentials",
    description: "Never in general views, analytics or support transcripts.",
    linkText: "Payment Support →",
    href: "/payments/support",
    imageSrc: "/images/data/12.png",
    imageAlt:
      "Office environment representing secure financial credentials processing",
  },
  {
    tag: "AI & ANALYTICS",
    title: "Purpose-bound processing",
    description:
      "No free text, documents or payment data in analytics; AI assists, never decides.",
    linkText: "Responsible AI →",
    href: "/responsible-ai",
    imageSrc: "/images/data/13.png",
    imageAlt: "Workspace laptop setup representing purpose-bound AI processing",
  },
] as const;

const ISSUE_ROUTER_CARDS: IssueRouterCard[] = [
  {
    title: "Privacy notices & rights",
    description: "Notices, legal roles and rights requests.",
    linkText: "Privacy Center →",
    href: "/privacy/center",
    imageSrc: "/images/data/14.png",
    imageAlt: "Discussion setup for privacy notices and rights",
  },
  {
    title: "Platform security",
    description: "The broader security architecture.",
    linkText: "Security Overview →",
    href: "/security/overview",
    imageSrc: "/images/data/15.png",
    imageAlt: "Modern workspace representing platform security architecture",
  },
  {
    title: "A possible vulnerability",
    description: "The security route — no secrets in general forms.",
    linkText: "Responsible Disclosure →",
    href: "/responsible-disclosure",
    imageSrc: "/images/data/16.png",
    imageAlt: "Working on laptop for vulnerability reporting",
  },
  {
    title: "A safety concern",
    description: "Trust & Safety reporting.",
    linkText: "Report a Concern →",
    href: "/trust-safety/report",
    imageSrc: "/images/data/17.png",
    imageAlt: "Office interior representing trust and safety concerns",
  },
] as const;

export default function SensitiveDataAndIssueRouter() {
  return (
    <section
      id="sensitive-data-and-issue-router"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        {/* Top Section: Sensitive Marketplace Data */}
        <div className="flex flex-col gap-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                  SENSITIVE MARKETPLACE DATA
                </span>
              </div>

              <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
                Verification, disputes, <br />
                concerns and payments <br />
                <span className="text-[#0E5A44]">
                  need stricter boundaries.
                </span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
              Public trust signals can use approved summary metadata — raw
              evidence stays in the workflow that requires it.
            </p>
          </div>

          {/* 4 Cards Grid (Top) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SENSITIVE_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="relative w-full rounded-[32px] overflow-hidden min-h-[360px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 group"
              >
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority={idx === 0}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />

                <div className="relative z-10 flex flex-col items-start">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                    {card.tag}
                  </span>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs text-gray-300 font-normal leading-relaxed mb-6">
                    {card.description}
                  </p>

                  <Link
                    href={card.href}
                    className="text-xs font-mono font-semibold text-white group-hover:text-[#9ED6CF] transition-colors"
                  >
                    {card.linkText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section: Issue Router */}
        <div className="flex flex-col gap-10">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                ISSUE ROUTER
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Which specialist{" "}
              <span className="text-[#0E5A44]">do you need?</span>
            </h2>
          </div>

          {/* 4 Cards Grid (Bottom - White Cards with Top Images) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {ISSUE_ROUTER_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="relative w-full aspect-[18/10] bg-gray-100 overflow-hidden">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="text-base font-bold text-[#111827]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="px-5 pb-5 pt-2 bg-white">
                  <Link
                    href={card.href}
                    className="text-xs font-mono font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors inline-flex items-center gap-1"
                  >
                    {card.linkText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
