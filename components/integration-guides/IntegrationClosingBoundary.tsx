"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ActionRoute {
  label: string;
  title: string;
  href: string;
}

const CLOSING_ACTION_ROUTES: ActionRoute[] = [
  {
    label: "PATTERNS",
    title: "Browse Integration Guides →",
    href: "#browse-integration-guides",
  },
  {
    label: "CONTRACTS",
    title: "Explore API Documentation →",
    href: "#explore-api-documentation",
  },
  {
    label: "HEALTH",
    title: "Check API Status →",
    href: "#check-api-status",
  },
] as const;

export default function IntegrationClosingBoundary() {
  return (
    <section
      id="integration-closing-boundary"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Top Hero Banner Card */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A]">
          <div className="relative min-h-[480px] sm:min-h-[520px]">
            {/* Background Image */}
            <Image
              src="/images/webhooks/15.png"
              alt="Modern architectural home exterior representing verified integration guidance"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Ambient Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F151BE0] via-[#0F151B8C] to-[#0F151B33]" />

            {/* Banner Content Container — Positioned at Bottom */}
            <div className="relative z-10 flex min-h-[480px] sm:min-h-[520px] flex-col justify-end p-6 sm:p-12 lg:p-14 gap-8">
              {/* Header Title Block (Bottom Aligned) */}
              <div className="flex flex-col items-start max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    INTEGRATION GUIDES
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold leading-[1.08] tracking-tight text-white">
                  Build from{" "}
                  <span className="text-[#9ED6CF]">verified guidance.</span>
                </h2>
              </div>

              {/* Bottom Glassmorphism Action Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 max-w-3xl gap-4 w-full">
                {CLOSING_ACTION_ROUTES.map((route, idx) => (
                  <Link
                    key={idx}
                    href={route.href}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-white/15 bg-black/40 p-4 sm:p-5 backdrop-blur-md hover:bg-black/60 transition-colors group"
                  >
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase">
                      {route.label}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#9ED6CF] transition-colors leading-snug">
                      {route.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Boundary Callout Card */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
            BOUNDARY
          </span>
          <p className="text-xs sm:text-[12.5px] text-[#4B5563] leading-relaxed font-normal">
            Integration Guides are source-governed implementation guidance.
            Exact endpoint/schema/authentication details belong to API
            Documentation; exact event/payload/delivery details belong to
            Webhooks. Guides do not create compatibility, credentials,
            entitlements or production guarantees, and completing an integration
            never grants contractual, financial, professional or organizational
            authority. Use API Status for current developer-service health.
          </p>
        </div>
      </div>
    </section>
  );
}
