"use client";

import React from "react";
import Link from "next/link";
import {
  Shield,
  Lock,
  UserCheck,
  Flag,
  Activity,
  Bot,
} from "lucide-react";

interface AssuranceCard {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
}

const ASSURANCE_CARDS: AssuranceCard[] = [
  {
    title: "Security Overview",
    description:
      "The published platform-security posture and available assurance material.",
    href: "/security-overview",
    icon: Shield,
    iconBg: "bg-[#E6F4EA]",
    iconColor: "text-[#0B6657]",
  },
  {
    title: "Data Protection",
    description: "How data-handling principles and controls are described.",
    href: "/data-protection",
    icon: Lock,
    iconBg: "bg-[#E8F0FE]",
    iconColor: "text-[#1D4ED8]",
  },
  {
    title: "Privacy Center",
    description:
      "Privacy information, choices and jurisdiction-aware notices.",
    href: "/privacy-center",
    icon: UserCheck,
    iconBg: "bg-[#E6F3F1]",
    iconColor: "text-[#0B6657]",
  },
  {
    title: "Responsible Disclosure",
    description:
      "The approved route for reporting a potential security issue.",
    href: "/responsible-disclosure",
    icon: Flag,
    iconBg: "bg-[#FEF3E2]",
    iconColor: "text-[#B45309]",
  },
  {
    title: "Service Status",
    description:
      "The current service state, from the authoritative status system.",
    href: "/service-status",
    icon: Activity,
    iconBg: "bg-[#E6F4EA]",
    iconColor: "text-[#0B6657]",
  },
  {
    title: "AI Transparency",
    description:
      "Where AI assists, and where human or policy authority is required.",
    href: "/governance/ai-transparency",
    icon: Bot,
    iconBg: "bg-[#F3E8FF]",
    iconColor: "text-[#7E22CE]",
  },
];

export default function SecurityAssuranceRoutes() {
  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 overflow-hidden border-b border-gray-200/70">
      <div className="max-w-7xl w-full mx-auto">
        {/* Tag line */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-4 h-[2px] bg-[#0B6657]" />
          <span className="text-xs sm:text-[13px] font-bold text-[#0B6657] tracking-wide">
            Assurance routes
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0D1C27] tracking-tight mb-3">
          Go straight to the authoritative detail.
        </h2>

        {/* Subtitle */}
        <p className="text-[#5A6A78] text-sm sm:text-base leading-relaxed mb-12">
          This page explains. Each specialist page holds the proof.
        </p>

        {/* 6 Cards 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ASSURANCE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-gray-300 transition-all duration-200 group flex flex-col justify-start"
              >
                {/* Icon Container */}
                <div
                  className={`w-10 h-10 rounded-xl ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-5 transition-transform group-hover:scale-105`}
                >
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-[#0D1C27] mb-2 group-hover:text-[#0B6657] transition-colors">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed">
                  {card.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
