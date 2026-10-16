"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function EvaluateEnterpriseReadinessSafely() {
  const readinessRows = [
    {
      topic: "Across jurisdictions?",
      description:
        "Eligibility, regulated services and contract/payment/data requirements can vary by market.",
      actionText: "Trust & Verification",
      href: "#",
    },
    {
      topic: "Access & security",
      description:
        "High-level SSO/identity and role-based access concepts only where supported.",
      actionText: "Security Review",
      href: "#",
    },
    {
      topic: "Integrations",
      description:
        "An API/integration evaluation path — no unsupported connectors listed.",
      actionText: "Developers",
      href: "#",
    },
    {
      topic: "Exporting records",
      description: "Controlled export/evidence where supported.",
      actionText: "Audit & Reporting",
      href: "#",
    },
    {
      topic: "Data handling",
      description:
        "Routed to Privacy/Data Protection; no confidential data in public demos.",
      actionText: "Security & Privacy",
      href: "#",
    },
  ];

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              CROSS-BORDER, SECURITY &amp; INTEGRATIONS
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Evaluate enterprise readiness —{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              safely.
            </span>
          </h1>
        </div>

        {/* Main 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Structured Feature Table */}
          <div className="lg:col-span-7 border-t border-[#E6E2D8] flex flex-col w-full">
            {readinessRows.map((row, index) => (
              <div
                key={index}
                className="py-6 border-b border-[#E6E2D8] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center hover:bg-[#F9F8F5]/60 transition-colors px-2 sm:px-4 rounded-xl"
              >
                {/* Topic Title */}
                <div className="sm:col-span-4 text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                  {row.topic}
                </div>

                {/* Description */}
                <div className="sm:col-span-5 text-xs text-[#555555] leading-relaxed pr-2">
                  {row.description}
                </div>

                {/* Action Link */}
                <div className="sm:col-span-3 flex sm:justify-end items-center">
                  <a
                    href={row.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6660] hover:underline"
                  >
                    {row.actionText}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Image with Floating Card Overlay */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5] w-full bg-neutral-200 border border-[#E6E2D8] shadow-sm">
              <Image
                src="/images/pro/13.png"
                alt="Enterprise readiness evaluation team"
                fill
                className="object-cover"
              />

              {/* Overlaid Card at Bottom */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-[#E6E2D8] shadow-lg flex flex-col gap-2">
                <span className="font-mono text-[9px] text-[#0A6660] tracking-widest uppercase font-semibold">
                  NOT AN ERP REPLACEMENT
                </span>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed font-medium">
                  No native purchase-order, invoice, supplier-master or ERP
                  replacement is claimed unless separately approved and
                  implemented.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
