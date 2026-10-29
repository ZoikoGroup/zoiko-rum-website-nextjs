"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface TroubleshootingRow {
  identifier: string;
  description: string;
  badgeText: string;
  badgeHref?: string;
  isLink?: boolean;
}

const TROUBLESHOOTING_ROWS: TroubleshootingRow[] = [
  {
    identifier: "Error identifier",
    description: "Only approved code, name or status from the technical source.",
    badgeText: "Source",
  },
  {
    identifier: "Retry guidance",
    description: "Published only if the source defines retryability or backoff.",
    badgeText: "Source",
  },
  {
    identifier: "Request validation",
    description: "Exact field/constraint behaviour from the payload schema.",
    badgeText: "Schema",
  },
  {
    identifier: "Authorization failure",
    description: "Safe auth/entitlement guidance — no hidden policy logic.",
    badgeText: "Safe route",
  },
  {
    identifier: "Service incident",
    description: "Route to API Status — docs never assert live incidents.",
    badgeText: "API Status →",
    badgeHref: "/status",
    isLink: true,
  },
  {
    identifier: "Security signal",
    description: "Potential vulnerability → Responsible Disclosure, never public troubleshooting.",
    badgeText: "Disclosure →",
    badgeHref: "/security",
    isLink: true,
  },
] as const;

export default function WebhookTroubleshootingSection() {
  return (
    <section
      id="delivery-failures-troubleshooting"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              DELIVERY FAILURES &amp; TROUBLESHOOTING
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Exact enough to diagnose <br />
            <span className="text-[#0E5A44]">— never inventive.</span>
          </h2>
        </div>

        {/* Main Grid: Troubleshooting Table Left, Support Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Troubleshooting Table (Transparent background matching page theme) */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <tbody className="divide-y divide-black/10 text-xs sm:text-[13px]">
                  {TROUBLESHOOTING_ROWS.map((row, idx) => (
                    <tr key={idx} className="transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-[#111827] w-[30%]">
                        {row.identifier}
                      </td>
                      <td className="py-4 px-4 text-[#4B5563] font-normal w-[50%]">
                        {row.description}
                      </td>
                      <td className="py-4 px-4 text-right w-[20%]">
                        {row.isLink ? (
                          <Link
                            href={row.badgeHref || "#"}
                            className="font-mono text-xs font-bold text-[#0E5A44] hover:underline"
                          >
                            {row.badgeText}
                          </Link>
                        ) : (
                          <span className="font-mono text-[10px] font-bold bg-[#EBE7DF] text-[#111827] px-3.5 py-1 rounded-full border border-black/5">
                            {row.badgeText}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Support Escalation 100% Image Container with Floating Glass Card */}
          <div className="lg:col-span-4 relative w-full aspect-[4/3] sm:min-h-[380px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100 flex flex-col justify-end p-6">
            <Image
              src="/images/webhooks/7.png"
              alt="Support escalation workspace for developer troubleshooting"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
              priority
            />

            {/* Floating Glassmorphism Content Card inside the Image */}
            <div className="relative z-10 bg-[#F7F5F0]/90 backdrop-blur-md rounded-2xl p-5 border border-black/10 shadow-lg flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                SUPPORT ESCALATION
              </span>
              <p className="text-xs sm:text-[13px] text-[#4B5563] font-normal leading-relaxed">
                Use the approved developer or account support route when available — no invented channels or SLAs.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}