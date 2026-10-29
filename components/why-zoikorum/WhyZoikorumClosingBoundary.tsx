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
    label: "BUYERS",
    title: "Find Professionals →",
    href: "#find-professionals",
  },
  {
    label: "PROFESSIONALS",
    title: "Become a Professional →",
    href: "#become-a-professional",
  },
  {
    label: "ORGANIZATIONS",
    title: "Explore Enterprise →",
    href: "#enterprise",
  },
] as const;

export default function WhyZoikorumClosingBoundary() {
  return (
    <section
      id="why-zoikorum-closing"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Top Hero Banner Card */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A]">
          <div className="relative min-h-[480px] sm:min-h-[520px]">
            {/* Background Image */}
            <Image
              src="/images/why/15.png"
              alt="Team discussing professional engagement clarity in an open workspace"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Ambient Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/35" />

            {/* Banner Content Container */}
            <div className="relative z-10 flex min-h-[480px] sm:min-h-[520px] flex-col justify-between p-6 sm:p-12 lg:p-14">
              {/* Header Title Block */}
              <div className="flex flex-col items-start max-w-2xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    WHY ZOIKORUM
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold leading-[1.08] tracking-tight text-white mb-4">
                  Choose expertise <br />
                  with more context. <br />
                  <span className="text-[#9ED6CF]">
                    Run the engagement
                  </span>{" "}
                  <br />
                  <span className="text-[#9ED6CF]">with more clarity.</span>
                </h2>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-lg">
                  Zoikorum is built for professional services that deserve a
                  clearer path from discovery to accountable completion.
                </p>
              </div>

              {/* Bottom Glassmorphism Action Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl pt-8">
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
            Zoikorum provides marketplace and engagement infrastructure; the
            selected professional or firm provides the underlying service[cite:
            16]. Exact verification, eligibility, payment protections,
            regulated-service availability and enterprise controls vary by
            service, jurisdiction, organization and approved program terms[cite:
            16]. Zoikorum does not guarantee professional quality, outcomes or
            the prevention of disputes.
          </p>
        </div>
      </div>
    </section>
  );
}
