import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DevRouteRow {
  label: string;
  description: string;
  linkText: string;
  href: string;
}

const DEV_ROUTES: DevRouteRow[] = [
  {
    label: "API documentation",
    description: "Integration documentation for ZoikoRum itself.",
    linkText: "Developers",
    href: "/developers",
  },
  {
    label: "API Status",
    description: "API, webhook and integration health.",
    linkText: "API Status",
    href: "/service-status",
  },
  {
    label: "Service Status",
    description: "Current approved platform availability.",
    linkText: "Service Status",
    href: "/service-status",
  },
  {
    label: "Platform vulnerabilities",
    description: "Never through marketplace intake.",
    linkText: "Responsible Disclosure",
    href: "/responsible-disclosure",
  },
] as const;

export default function DevPlatform() {
  return (
    <section
      id="dev-platform"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              DEVELOPERS & PLATFORM
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-xl">
            Building on ZoikoRum? <br />
            <span className="text-[#0E5A44]">Different route.</span>
          </h2>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Developer Link Rows */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
            {DEV_ROUTES.map((route, index) => (
              <div
                key={index}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
              >
                <div className="flex flex-col sm:max-w-md">
                  <span className="text-sm font-bold text-[#111827] mb-0.5">
                    {route.label}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    {route.description}
                  </span>
                </div>

                <Link
                  href={route.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E5A44] hover:text-[#0B4836] transition-colors shrink-0 font-mono"
                >
                  <span>{route.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Right Column: Image Card with Floating Badge */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-lg border border-black/10 bg-gray-900 flex flex-col justify-end p-6">
              {/* Background Image */}
              <Image
                src="/images/tech/13.png"
                alt="Workstation laptop representing developer and platform resources"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />

              {/* Floating Bottom Card */}
              <div className="relative z-10 w-full bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-black/10 flex flex-col items-start">
                <span className="text-[10px] font-bold tracking-widest text-[#0A6660] uppercase font-mono mb-1.5">
                  MARKETPLACE VS PLATFORM
                </span>

                <p className="text-xs text-[#111827] leading-relaxed font-medium">
                  This page is for hiring technology expertise — not ZoikoRum's
                  own APIs or status.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
