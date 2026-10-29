"use client";

import React, { useState } from "react";
import Image from "next/image";

interface WebhookStateItem {
  id: string;
  number: string;
  title: string;
  description: string;
  uiRule: string;
}

const WEBHOOK_STATES: WebhookStateItem[] = [
  {
    id: "documented",
    number: "01",
    title: "Documented",
    description: "A public event contract exists.",
    uiRule: "Does not imply every organization can use it.",
  },
  {
    id: "available",
    number: "02",
    title: "Available",
    description: "Offered in the applicable product/market state.",
    uiRule: "Requires active feature flag or market eligibility approval.",
  },
  {
    id: "entitled",
    number: "03",
    title: "Entitled",
    description: "Org/user/machine has approved access.",
    uiRule:
      "Verified against organization permission boundaries and role assignments.",
  },
  {
    id: "configured",
    number: "04",
    title: "Configured",
    description: "Required setup is complete.",
    uiRule:
      "Endpoints, secrets, and verification signing keys are provisioned.",
  },
  {
    id: "healthy",
    number: "05",
    title: "Healthy",
    description: "The runtime service is operating.",
    uiRule:
      "Recent delivery telemetry confirms low error rates and active heartbeat.",
  },
  {
    id: "preview",
    number: "06",
    title: "Preview",
    description: "Limited lifecycle or availability.",
    uiRule:
      "Subject to schema revisions; production dependency is discouraged.",
  },
  {
    id: "unavailable",
    number: "07",
    title: "Unavailable",
    description: "No current access in this context.",
    uiRule: "Restricted by market, tier, or compliance boundary.",
  },
  {
    id: "unknown",
    number: "08",
    title: "Unknown",
    description: "Source missing or unreachable.",
    uiRule: "Telemetry cannot verify current state; treat as unverified.",
  },
];

export default function WebhookStatesSection() {
  const [activeStateId, setActiveStateId] = useState<string>("documented");

  const currentState =
    WEBHOOK_STATES.find((s) => s.id === activeStateId) || WEBHOOK_STATES[0];

  return (
    <section
      id="webhook-states"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              DOCUMENTED &middot; AVAILABLE &middot; ENTITLED &middot;
              CONFIGURED &middot; HEALTHY
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
            Five different states <span className="text-[#0E5A44]">—</span>{" "}
            <br />
            <span className="text-[#0E5A44]">never one checkmark.</span>
          </h2>
        </div>

        {/* Master Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive State List (01 to 08) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {WEBHOOK_STATES.map((state) => {
              const isActive = activeStateId === state.id;

              return (
                <button
                  key={state.id}
                  type="button"
                  onClick={() => setActiveStateId(state.id)}
                  className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl border text-xs sm:text-sm transition-all cursor-pointer ${
                    isActive
                      ? "bg-white text-[#111827] border-[#0E5A44] ring-1 ring-[#0E5A44] shadow-sm font-bold"
                      : "bg-white text-[#6B7280] border-black/10 hover:border-black/20 hover:text-[#111827]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs px-2 py-1 rounded-md ${
                        isActive
                          ? "bg-[#0E5A44] text-white font-bold"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {state.number}
                    </span>
                    <span className="font-semibold text-[#111827]">
                      {state.title}
                    </span>
                  </div>

                  <span className="text-xs text-[#4B5563] font-normal text-right max-w-[240px] sm:max-w-sm truncate">
                    {state.description}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Office Workspace Image with Floating UI Rule Badge */}
          <div className="lg:col-span-5 relative flex flex-col gap-4">
            <div className="relative w-full aspect-[4/3] sm:min-h-[480px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900">
              <Image
                src="/images/webhooks/10.png"
                alt="Teams collaborating across workstations evaluating webhook states and governance"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Floating UI Rule Dark Card */}
            <div className="bg-[#0F151B] text-white rounded-2xl p-5 border border-white/15 shadow-lg flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9ED6CF]" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase">
                  UI RULE &middot; {currentState.title.toUpperCase()}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-gray-200 font-normal leading-relaxed">
                {currentState.uiRule}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
