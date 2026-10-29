"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RouteOption {
  id: string;
  num: string;
  title: string;
  primaryRoute: string;
  isThisRoute: boolean;
  description: string;
  neverWarning: string;
  buttonText: string;
  buttonHref: string;
}

const ROUTE_OPTIONS: RouteOption[] = [
  {
    id: "vulnerability",
    num: "01",
    title: "Potential platform / app / API vulnerability",
    primaryRoute: "RESPONSIBLE DISCLOSURE",
    isThisRoute: true,
    description:
      "Continue to the current policy, scope and approved reporting channel.",
    neverWarning: "Never: sending it to generic support.",
    buttonText: "Continue to report",
    buttonHref: "#submit",
  },
  {
    id: "account-activity",
    num: "02",
    title: "Suspicious account activity / takeover",
    primaryRoute: "ACCOUNT SECURITY & TRUST",
    isThisRoute: false,
    description:
      "Route directly to Account Security for credential revocation and session reset.",
    neverWarning: "Never: disclosing raw security exploit parameters here.",
    buttonText: "Go to Account Security",
    buttonHref: "/account/security",
  },
  {
    id: "privacy-rights",
    num: "03",
    title: "Privacy question or rights request",
    primaryRoute: "PRIVACY CENTER",
    isThisRoute: false,
    description:
      "Submit statutory rights requests through the verified Privacy Center workflow.",
    neverWarning:
      "Never: treating technical vulnerability forms as privacy access.",
    buttonText: "Go to Privacy Center",
    buttonHref: "/privacy-center",
  },
  {
    id: "data-incident",
    num: "04",
    title: "Possible incident affecting my data",
    primaryRoute: "DATA GOVERNANCE & PRIVACY",
    isThisRoute: false,
    description:
      "Report potential personal data impact to Data Protection specialists.",
    neverWarning:
      "Never: using public issue trackers for privacy incident reports.",
    buttonText: "Report Data Concern",
    buttonHref: "/privacy/incident-report",
  },
  {
    id: "payment-issue",
    num: "05",
    title: "Suspicious or unauthorized payment",
    primaryRoute: "PAYMENT SUPPORT",
    isThisRoute: false,
    description:
      "Route directly to Payment Support for transaction holds and dispute review.",
    neverWarning:
      "Never: sharing full payment credentials in vulnerability disclosures.",
    buttonText: "Contact Payment Support",
    buttonHref: "/payment-support",
  },
  {
    id: "abuse-harassment",
    num: "06",
    title: "Harassment, impersonation or abuse",
    primaryRoute: "TRUST & SAFETY",
    isThisRoute: false,
    description:
      "File safety and policy violation reports directly with Trust & Safety.",
    neverWarning:
      "Never: routing marketplace conduct reports to engineering disclosure channels.",
    buttonText: "Report to Trust & Safety",
    buttonHref: "/report-a-concern",
  },
  {
    id: "contested-facts",
    num: "07",
    title: "Contested engagement facts",
    primaryRoute: "DISPUTE RESOLUTION",
    isThisRoute: false,
    description:
      "Initiate formal engagement dispute review through dispute management.",
    neverWarning:
      "Never: submitting contract grievances to vulnerability triage.",
    buttonText: "Go to Dispute Resolution",
    buttonHref: "/dispute-resolution",
  },
  {
    id: "outage-degraded",
    num: "08",
    title: "Live outage or degraded service",
    primaryRoute: "SYSTEM STATUS",
    isThisRoute: false,
    description:
      "Check live platform operational health and reported incident status.",
    neverWarning:
      "Never: reporting routine uptime interruptions as security vulnerabilities.",
    buttonText: "View System Status",
    buttonHref: "/service-status",
  },
] as const;

export default function RightRouteSection() {
  const [selectedRouteId, setSelectedRouteId] =
    useState<string>("vulnerability");

  const selectedRoute =
    ROUTE_OPTIONS.find((r) => r.id === selectedRouteId) || ROUTE_OPTIONS[0];

  return (
    <section
      id="right-route"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                IS THIS THE RIGHT ROUTE?
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Security vulnerability, account <br />
              problem, <span className="text-[#0E5A44]">
                privacy concern
              </span>{" "}
              <br />
              <span className="text-[#0E5A44]">or marketplace issue?</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            These routes are handled by different specialist teams. Choose what
            you observed before entering sensitive technical information.
          </p>
        </div>

        {/* Master-Detail Interactive Route Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: 8 Route Selector Options */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {ROUTE_OPTIONS.map((route) => {
              const isSelected = route.id === selectedRouteId;

              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setSelectedRouteId(route.id)}
                  className={`w-full text-left p-4 sm:p-4.5 rounded-2xl transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-white text-[#111827] border-2 border-[#0E5A44] shadow-md"
                      : "bg-transparent text-[#4B5563] hover:bg-white/60 border border-black/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                        isSelected
                          ? "bg-[#0E5A44] text-white"
                          : "bg-black/5 text-[#6B7280]"
                      }`}
                    >
                      {route.num}
                    </span>
                    <span className="text-xs sm:text-sm font-bold">
                      {route.title}
                    </span>
                  </div>

                  {isSelected && (
                    <ArrowRight className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Hero Image with Floating Selected Route Overlay Card */}
          <div className="lg:col-span-7 relative min-h-[480px] sm:min-h-[540px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 flex flex-col justify-end p-6 sm:p-8">
            {/* Background Context Image */}
            <Image
              src="/images/res/4.png"
              alt="Security engineers analyzing routing channels on laptops in modern office"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              priority
            />

            {/* Dark Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Floating Detail Card Overlay */}
            <div className="relative z-10 bg-[#F7F5F0]/95 rounded-[24px] p-6 border border-black/10 shadow-lg backdrop-blur-xs flex flex-col gap-4">
              {/* Card Top Row */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#4B5563] uppercase">
                  PRIMARY ROUTE · {selectedRoute.primaryRoute}
                </span>

                {selectedRoute.isThisRoute && (
                  <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5">
                    THIS ROUTE
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                {selectedRoute.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                {selectedRoute.description}
              </p>

              {/* Never Warning Box */}
              <div className="bg-[#F2EFE9] rounded-xl p-3 border border-black/10">
                <p className="text-xs font-mono text-[#855B14] font-medium">
                  {selectedRoute.neverWarning}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Link
                  href={selectedRoute.buttonHref}
                  className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
                >
                  {selectedRoute.buttonText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
