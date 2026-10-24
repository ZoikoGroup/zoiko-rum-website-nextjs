"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ActionRoute {
  label: string;
  title: string;
  href: string;
}

const DISPUTE_ACTION_ROUTES: ActionRoute[] = [
  {
    label: "DISCOVER",
    title: "Find Professionals →",
    href: "#find-professionals",
  },
  {
    label: "YOUR ENGAGEMENT",
    title: "Manage an Existing Engagement →",
    href: "/engagements/manage",
  },
  {
    label: "ORGANIZATIONS",
    title: "Enterprise Access →",
    href: "#enterprise",
  },
] as const;

export default function DisputeNextStepBoundary() {
  return (
    <section
      id="dispute-next-step"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Hero Banner Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A]">
          <div className="relative min-h-[460px] sm:min-h-[500px]">
            {/* Background Image */}
            <Image
              src="/images/tech/24.png"
              alt="Engineers and professionals collaborating in modern workspace explaining non-happy paths"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Ambient Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/35" />

            {/* Banner Content Container */}
            <div className="relative z-10 flex min-h-[460px] sm:min-h-[500px] flex-col justify-between p-6 sm:p-12 lg:p-14">
              {/* Header Title Block */}
              <div className="flex flex-col items-start max-w-2xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    NEXT STEP
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold leading-[1.08] tracking-tight text-white">
                  Professional services <br />
                  move faster when <br />
                  <span className="text-[#9ED6CF]">non-happy paths</span> <br />
                  <span className="text-[#9ED6CF]">are explainable too.</span>
                </h2>
              </div>

              {/* Bottom Glassmorphism Action Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 max-w-2xl gap-4 w-full pt-8">
                {DISPUTE_ACTION_ROUTES.map((route, idx) => (
                  <Link
                    key={idx}
                    href={route.href}
                    className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-black/40 p-4 sm:p-5 backdrop-blur-md hover:bg-black/60 transition-colors group"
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

        {/* Bottom Required Boundary Callout Box */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-2">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
            REQUIRED BOUNDARY
          </span>
          <p className="text-xs sm:text-[12.5px] text-[#4B5563] leading-relaxed font-normal">
            ZoikoRum provides marketplace and engagement infrastructure[cite:
            16]. Dispute processes, available resolution methods, payment
            effects, timing, remedies and legal rights can vary by engagement,
            program and jurisdiction. An open dispute is not a finding of
            fault. Dispute Resolution does not replace legal
            advice, and a dispute outcome is separate from downstream
            payment-provider execution. The applicable signed-in flow and
            governing terms are authoritative for the current engagement.
          </p>
        </div>
      </div>
    </section>
  );
}
