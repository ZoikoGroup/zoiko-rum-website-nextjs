"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function StaleDecisionsCannotPersist() {
  const [activeTrigger, setActiveTrigger] = useState(3);

  const triggers = [
    {
      id: 1,
      title: "Participant change",
      triggerTag: "TRIGGER 01",
      example: "A team member or representative is assigned or replaced.",
      description:
        "Triggers eligibility re-evaluation and verifies authority credentials for the new actor.",
    },
    {
      id: 2,
      title: "Jurisdiction change",
      triggerTag: "TRIGGER 02",
      example: "Delivery location or regulatory governing jurisdiction shifts.",
      description:
        "Re-evaluates compliance policy, cross-border restrictions, and tax requirements.",
    },
    {
      id: 3,
      title: "Scope / SOW change",
      triggerTag: "TRIGGER 03",
      example: "A material deliverable, term or version update.",
      description:
        "Invalidate stale approvals and requirements where authoritative rules say the context changed.",
    },
    {
      id: 4,
      title: "Commercial change",
      triggerTag: "TRIGGER 04",
      example:
        "Budget increase, fee restructure, or payment schedule modification.",
      description:
        "Triggers financial authority approval routing and updates payment protection parameters.",
    },
    {
      id: 5,
      title: "Policy change",
      triggerTag: "TRIGGER 05",
      example:
        "Enterprise governance rules or approval thresholds are updated.",
      description:
        "Re-applies policy engine constraints across active engagements to flag non-conforming states.",
    },
  ];

  const bottomCards = [
    {
      tag: "Change detected",
      title: "“This engagement changed. Re-checking applicable controls.”",
      subtitle: "Wait, or open the change summary.",
    },
    {
      tag: "Input needed",
      title: "Action-required card",
      subtitle: "Names the exact missing input and its source owner.",
    },
    {
      tag: "PRIOR DECISION STATE",
      title: "Shown as historical",
      subtitle: "Current readiness no longer relies on it.",
    },
    {
      tag: "Source unavailable",
      title: "Unknown — no silent pass",
      subtitle: "Retry, or view source status.",
    },
    {
      tag: "Complete",
      title: "Delta summary",
      subtitle: "What changed, what stayed current, new actions.",
    },
  ];

  const currentTriggerData =
    triggers.find((t) => t.id === activeTrigger) || triggers[2];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              CHANGE &amp; RE-EVALUATION
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-4xl leading-[1.08]">
            Stale decisions{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              cannot persist.
            </span>
          </h1>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full mb-8">
          {/* Left Column: Triggers Accordion / Selector Stack */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-3">
            {triggers.map((trigger) => {
              const isActive = trigger.id === activeTrigger;
              const numStr = String(trigger.id).padStart(2, "0");

              return (
                <button
                  key={trigger.id}
                  onClick={() => setActiveTrigger(trigger.id)}
                  className={`w-full rounded-2xl p-4 border transition-all flex items-center justify-between text-left cursor-pointer shadow-sm ${
                    isActive
                      ? "bg-white text-[#1A1A1A] border-[#E6E2D8] shadow-md ring-1 ring-[#0A6660]/20"
                      : "bg-[#F7F5F0] text-[#555555] border-transparent hover:bg-white/60"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-semibold ${
                        isActive
                          ? "bg-[#0A6660] text-white"
                          : "bg-[#EAE6DD] text-[#777777]"
                      }`}
                    >
                      {numStr}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold ${
                        isActive ? "text-[#1A1A1A]" : "text-[#555555]"
                      }`}
                    >
                      {trigger.title}
                    </span>
                  </div>

                  {isActive && (
                    <ArrowRight className="w-4 h-4 text-[#0A6660] flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Hero Image with Overlay Card */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden aspect-[16/11] min-h-[380px] bg-neutral-200 border border-[#E6E2D8] shadow-sm flex items-end p-6 sm:p-8">
            <Image
              src="/images/eng/11.png"
              alt="Change and re-evaluation workspace"
              fill
              className="object-cover"
            />

            {/* White Floating Card Overlay */}
            <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-[#E6E2D8] shadow-lg max-w-xl w-full flex flex-col gap-3">
              <span className="font-mono text-[10px] font-semibold text-[#0A6660] tracking-widest uppercase">
                {currentTriggerData.triggerTag}
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-[#1A1A1A]">
                {currentTriggerData.title}
              </h3>
              <p className="text-xs text-[#333333] font-medium leading-relaxed">
                Example: {currentTriggerData.example}
              </p>
              <p className="text-xs text-[#666666] leading-relaxed pt-2 border-t border-[#F2EFE9]">
                {currentTriggerData.description}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 5 Status Outcome Cards */}
        <div className="rounded-3xl border border-[#E6E2D8] shadow-sm p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-full">
          {bottomCards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-3 pr-4 border-b sm:border-b-0 sm:border-r border-[#F2EFE9] last:border-0 last:pr-0 pb-4 sm:pb-0"
            >
              <span className="font-mono text-[9px] text-[#0A6660] tracking-widest uppercase font-semibold">
                {card.tag}
              </span>
              <div className="flex flex-col gap-1.5">
                <h4 className="text-xs sm:text-sm font-semibold text-[#1A1A1A] leading-tight">
                  {card.title}
                </h4>
                <p className="text-[11px] text-[#666666] leading-relaxed">
                  {card.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
