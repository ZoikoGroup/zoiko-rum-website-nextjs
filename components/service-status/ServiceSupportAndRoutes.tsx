"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

interface SupportRouteRule {
  text: string;
}

interface OperationalRouteCard {
  tag: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SUPPORT_RULES: SupportRouteRule[] = [
  { text: "Account, organization or permission problems → Support." },
  { text: "Payment or payout issues → Payment Support." },
  {
    text: "A resolved incident still affecting you → Support, with the incident reference.",
  },
  {
    text: "Subscribe to updates — only through an approved subscription mechanism, shown when available.",
  },
] as const;

const ROUTE_CARDS: OperationalRouteCard[] = [
  {
    tag: "DEVELOPERS",
    title: "API Status",
    description:
      "API, webhook and integration health — the same canonical incident source.",
    linkText: "API Status →",
    href: "/developers/api-status",
    imageSrc: "/images/service/6.png",
    imageAlt: "Developer laptop with API workspace",
  },
  {
    tag: "SECURITY",
    title: "Found a vulnerability?",
    description: "Use Responsible Disclosure — not this page.",
    linkText: "Responsible Disclosure →",
    href: "/security/responsible-disclosure",
    imageSrc: "/images/service/7.png",
    imageAlt: "Security engineer analyzing vulnerabilities on laptop",
  },
  {
    tag: "PRIVACY",
    title: "Data or privacy concern",
    description: "Status alone never establishes a privacy incident.",
    linkText: "Privacy Center →",
    href: "/privacy/center",
    imageSrc: "/images/service/8.png",
    imageAlt: "Colleagues holding privacy discussion in open office",
  },
  {
    tag: "PAYMENTS",
    title: "Payment state",
    description: "Status doesn't determine payment or account state.",
    linkText: "Payment Support →",
    href: "/payments/support",
    imageSrc: "/images/service/9.png",
    imageAlt: "Overhead view of laptop showing payment workflow",
  },
] as const;

export default function ServiceSupportAndRoutes() {
  return (
    <section
      id="service-support-and-routes"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Hero Banner Section */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-lg">
          <div className="relative min-h-[460px] sm:min-h-[480px]">
            {/* Background Image */}
            <Image
              src="/images/service/5.png"
              alt="User getting support at desktop workspace"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

            {/* Content Container */}
            <div className="relative z-10 flex min-h-[460px] sm:min-h-[480px] flex-col lg:flex-row lg:items-center justify-between gap-8 p-6 sm:p-12 lg:p-14">
              {/* Left Column: Heading & Support CTA */}
              <div className="flex flex-col items-start max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                    STILL HAVING TROUBLE?
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.08] tracking-tight text-white mb-4">
                  No public incident <br />
                  <span className="text-[#9ED6CF]">
                    ≠ your account is unaffected.
                  </span>
                </h2>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-8 max-w-md">
                  If your issue isn't reflected in the current public status,
                  use the appropriate support route for account-specific help.
                </p>

                <Link
                  href="/support"
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
                >
                  Get support
                </Link>
              </div>

              {/* Right Column: Glassmorphism Support Guidelines Cards Stack */}
              <div className="flex flex-col gap-3 w-full lg:max-w-md">
                {SUPPORT_RULES.map((rule, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/40 p-3.5 backdrop-blur-md"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#9ED6CF] stroke-[3]" />
                    </div>
                    <p className="text-xs text-gray-200 font-medium leading-relaxed">
                      {rule.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Operational Status Cards Grid */}
        <div className="flex flex-col gap-8">
          {/* Subheader */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                THE RIGHT PLACE FOR EACH QUESTION
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#111827] leading-[1.1]">
              Operational status <br />
              <span className="text-[#0E5A44]">— and what it isn't.</span>
            </h3>
          </div>

          {/* 4 Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {ROUTE_CARDS.map((card, index) => (
              <div
                key={index}
                className="relative w-full rounded-[32px] overflow-hidden min-h-[340px] shadow-md border border-black/10 bg-gray-900 flex flex-col justify-end p-6 group"
              >
                {/* Image */}
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />

                {/* Content Overlay */}
                <div className="relative z-10 flex flex-col items-start">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-[#9ED6CF] uppercase mb-1.5">
                    {card.tag}
                  </span>

                  <h4 className="text-xl font-bold text-white mb-2">
                    {card.title}
                  </h4>

                  <p className="text-xs text-gray-300 font-normal leading-relaxed mb-6">
                    {card.description}
                  </p>

                  <Link
                    href={card.href}
                    className="text-xs font-mono font-semibold text-white group-hover:text-[#9ED6CF] transition-colors"
                  >
                    {card.linkText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
