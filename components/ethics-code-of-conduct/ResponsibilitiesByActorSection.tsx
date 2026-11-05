"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface ActorResponsibility {
  id: string;
  tabLabel: string;
  badgeLabel: string;
  description: string;
  points: string[];
  imageAlt: string;
}

const ACTOR_RESPONSIBILITIES: ActorResponsibility[] = [
  {
    id: "buyers",
    tabLabel: "Buyers",
    badgeLabel: "Buyers",
    description:
      "Describe needs honestly, engage respectfully and act only within the authority your organization assigns.",
    points: [
      "Accurate requirements and engagement facts",
      "Respectful communication and boundaries",
      "Use disputes — not accusations — for contested facts",
    ],
    imageAlt:
      "Buyers reviewing engagement terms and documentation collaboratively",
  },
  {
    id: "professionals-firms",
    tabLabel: "Professionals & firms",
    badgeLabel: "Professionals & firms",
    description:
      "Represent your credentials, scope, and professional truth with absolute integrity across every project phase.",
    points: [
      "Accurate professional truth and verified credentials",
      "Clear adherence to scoped engagement controls",
      "Respect for independent professional standards and duties",
    ],
    imageAlt: "Professionals collaborating in an office environment",
  },
  {
    id: "enterprise-teams",
    tabLabel: "Enterprise & teams",
    badgeLabel: "Enterprise & teams",
    description:
      "Maintain clear organization policy boundaries, accountable authorization flows, and secure audit trails.",
    points: [
      "Explicit declaration of enterprise-specific policy rules",
      "Designated authority sign-offs for consequential actions",
      "Least-privilege access protection for sensitive records",
    ],
    imageAlt:
      "Enterprise team reviewing governance policies and access controls",
  },
  {
    id: "platform-context",
    tabLabel: "Platform context",
    badgeLabel: "Platform context",
    description:
      "Ensure neutral marketplace baselines, safe failure states, and transparent provenance referencing.",
    points: [
      "Clear separation between marketplace baselines and custom policies",
      "Safe failure behavior during source unavailability or input conflicts",
      "Strict immutability and provenance attachment to owning domains",
    ],
    imageAlt: "Platform infrastructure and governance context display",
  },
];

export default function ResponsibilitiesByActorSection() {
  const [activeTabId, setActiveTabId] = useState<string>("buyers");

  const activeActor =
    ACTOR_RESPONSIBILITIES.find((a) => a.id === activeTabId) ||
    ACTOR_RESPONSIBILITIES[0];

  return (
    <section
      id="by-actor"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              RESPONSIBILITIES BY ACTOR
            </span>
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
            Everyone has a part <br />
            <span className="text-[#0E5A44]">— within their role.</span>
          </h2>
        </div>

        {/* Main Grid: Left Tabs & Info, Right Feature Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Tab Switcher & Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Tabs Bar Container */}
            <div className="bg-[#EFECE6] p-1.5 rounded-2xl flex items-center gap-1 overflow-x-auto no-scrollbar border border-black/10">
              {ACTOR_RESPONSIBILITIES.map((actor) => {
                const isActive = activeTabId === actor.id;

                return (
                  <button
                    key={actor.id}
                    type="button"
                    onClick={() => setActiveTabId(actor.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-white text-[#111827] font-bold shadow-xs border border-black/10"
                        : "text-[#4B5563] hover:text-[#111827] hover:bg-white/50"
                    }`}
                  >
                    {actor.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Active Actor Description */}
            <p className="text-sm sm:text-base text-[#111827] font-medium leading-relaxed">
              {activeActor.description}
            </p>

            {/* Bullet Points Box */}
            <div className="bg-white rounded-2xl p-6 border border-black/10 shadow-[0_4px_16px_#0000000F] flex flex-col gap-4">
              {activeActor.points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E6F4F1] border border-[#34D1BF]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#0E5A44]" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Feature Image Container using /images/ethics/12.png */}
          <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[440px] rounded-[32px] overflow-hidden bg-gray-900 border border-black/10 shadow-[0_4px_20px_#0000001A]">
            <Image
              src="/images/ethics/12.png"
              alt={activeActor.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-opacity duration-300"
              priority
            />

            {/* Floating Badge on Bottom-Left of Image */}
            <div className="absolute bottom-6 left-6 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-black/10 shadow-md">
              <span className="text-xs font-mono font-bold text-[#111827] uppercase">
                {activeActor.badgeLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
