"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SpecialistRouteCard {
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const ROUTE_CARDS: SpecialistRouteCard[] = [
  {
    title: "Privacy question or concern",
    description: "Stays here — use the privacy route for your context.",
    linkText: "Find My Privacy Action →",
    href: "/privacy/actions",
    imageSrc: "/images/priv/17.png",
    imageAlt:
      "Two individuals discussing privacy options in an open office setting",
  },
  {
    title: "Security vulnerability",
    description: "Responsible Disclosure — no secrets in general forms.",
    linkText: "Responsible Disclosure →",
    href: "/responsible-disclosure",
    imageSrc: "/images/priv/18.png",
    imageAlt: "Person typing on laptop reviewing security parameters",
  },
  {
    title: "Marketplace safety concern",
    description: "Trust & Safety reporting.",
    linkText: "Report a Concern →",
    href: "/trust-safety/report",
    imageSrc: "/images/priv/19.png",
    imageAlt: "Modern interior meeting nook for safety reporting",
  },
  {
    title: "Engagement dispute",
    description: "Handled by Dispute Resolution.",
    linkText: "Dispute Resolution →",
    href: "/disputes/resolution",
    imageSrc: "/images/priv/20.png",
    imageAlt:
      "Digital tablet workspace displaying dispute management interface",
  },
  {
    title: "Payment issue",
    description: "Handled by Payment Support.",
    linkText: "Payment Support →",
    href: "/payments/support",
    imageSrc: "/images/priv/21.png",
    imageAlt: "Minimal workstation setup for billing and payment support",
  },
  {
    title: "Account help",
    description: "General account and product support.",
    linkText: "Support →",
    href: "/support",
    imageSrc: "/images/priv/22.png",
    imageAlt: "Account holder seeking general product support",
  },
] as const;

export default function SpecialistIssueRouter() {
  return (
    <section
      id="specialist-issue-router"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Hero Cards: Data Protection & Security Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Data Protection */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[420px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            <Image
              src="/images/priv/15.png"
              alt="Data Protection technical and operational lifecycle workspace"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                DATA PROTECTION
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                How data is handled
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                The technical and operational lifecycle — minimization, access,
                retention and location.
              </p>

              <Link
                href="/data-protection"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
              >
                Explore Data Protection
              </Link>
            </div>
          </div>

          {/* Card 2: Security Overview */}
          <div className="relative w-full rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[420px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 sm:p-8 group">
            <Image
              src="/images/priv/16.png"
              alt="Modern architectural structure representing platform security architecture"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gray-300 uppercase mb-2">
                SECURITY OVERVIEW
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                How the platform is secured
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                Security architecture and evidence routes — separate from
                privacy rights.
              </p>

              <Link
                href="/security/overview"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
              >
                Security Overview
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section: Specialist Issue Router */}
        <div className="flex flex-col gap-10">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SPECIALIST ISSUE ROUTER
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Not a privacy question? <br />
              <span className="text-[#0E5A44]">
                Here&apos;s the right path.
              </span>
            </h2>
          </div>

          {/* 6 Cards Grid (2 rows x 3 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {ROUTE_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[28px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Top Image */}
                  <div className="relative w-full aspect-[24/9] bg-gray-100 overflow-hidden">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Body Content */}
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
