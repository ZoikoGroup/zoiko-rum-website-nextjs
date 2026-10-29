"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ROUTES = [
  {
    title: "Responsible Disclosure",
    subtitle: "Found a potential security issue?",
    href: "/responsible-disclosure",
  },
  {
    title: "Service Status",
    subtitle: "Need the current state?",
    href: "/service-status",
  },
  {
    title: "Accessibility",
    subtitle: "Need informational assistance?",
    href: "/accessibility",
  },
  {
    title: "Trust & Safety",
    subtitle: "Marketplace conduct or disputes?",
    href: "/trust-framework",
  },
  {
    title: "Support",
    subtitle: "Account or product help?",
    href: "/support/customer",
  },
];

export default function SecurityOperationalRoutes() {
  return (
    <section className="relative w-full bg-white text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Operational transparency
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          Report a concern, or check the current service state.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-10 max-w-2xl">
          Each need has its own route, so security reports never end up in a sales form.
        </p>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 5 Routes List (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] divide-y divide-gray-100 overflow-hidden">
            {ROUTES.map((route) => (
              <Link
                key={route.title}
                href={route.href}
                className="p-5 sm:p-6 flex items-center justify-between hover:bg-gray-50/60 transition-colors group"
              >
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#0D1C27] group-hover:text-[#0B6657] transition-colors">
                    {route.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5A6A78] mt-0.5">
                    {route.subtitle}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#0B6657] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>

          {/* Right Column: Service Status Callout Box (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <span className="text-[11px] font-bold text-[#5A6A78] uppercase tracking-wider block mb-2">
              Service status
            </span>
            <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
              This page doesn't restate uptime. The status system is the source of truth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
