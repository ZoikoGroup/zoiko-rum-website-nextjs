"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DiscoveryCard {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly href: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

interface SecondaryActionCard {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const DISCOVERY_CARDS: readonly DiscoveryCard[] = [
  {
    eyebrow: "I want one person",
    title: "Browse Professionals",
    description:
      "Explore individual professionals and the expertise each one describes.",
    cta: "Browse Professionals",
    href: "/professionals",
    imageSrc: "/images/find-expertise/1.png",
    imageAlt: "Individual professional reviewing notes at a desk",
  },
  {
    eyebrow: "I want a team or organization",
    title: "Browse Firms",
    description: "Explore professional-services firms by name or service.",
    cta: "Browse Firms",
    href: "/firms",
    imageSrc: "/images/find-expertise/2.png",
    imageAlt: "Colleagues collaborating at a laptop in a firm office",
  },
  {
    eyebrow: "I know the type of work",
    title: "Browse Services",
    description:
      "Start from the service, before you decide who should provide it.",
    cta: "Browse Services",
    href: "/services",
    imageSrc: "/images/find-expertise/3.png",
    imageAlt: "Specialist reviewing architectural plans on site",
  },
] as const;

const SECONDARY_CARDS: readonly SecondaryActionCard[] = [
  {
    eyebrow: "I already have a requirement",
    title: "Post a Requirement",
    description:
      "Describe it and review it before you submit. You may need to sign in, and a response is not guaranteed.",
    href: "/requirements/new",
  },
  {
    eyebrow: "I've searched here before",
    title: "Saved Searches",
    description:
      "Return to the criteria you saved. You sign in there, so nothing private appears on this page.",
    href: "/saved-searches",
  },
] as const;

export default function FindExpertiseSuite() {
  return (
    <>
      {/* 1. Hero Section (Dark background split across top half behind overlapping discovery cards) */}
      <section
        id="find-expertise-hero"
        className="relative w-full bg-[#F5F5F2] pt-14 sm:pt-16 lg:pt-20 pb-10 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        {/* Dark backdrop band on the section itself (not parent wrapper) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[430px] sm:h-[455px] lg:h-[470px] bg-[#091514]"
        />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center gap-10 sm:gap-12">
          {/* Centered Hero Header */}
          <div className="flex flex-col items-center text-center max-w-3xl gap-4 text-white">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-medium"
            >
              <Link
                href="/"
                className="text-white/65 hover:text-white transition-colors"
              >
                Home
              </Link>
              <span className="text-white/40" aria-hidden="true">
                /
              </span>
              <Link
                href="/for-buyers"
                className="text-white/65 hover:text-white transition-colors"
              >
                For Buyers
              </Link>
              <span className="text-white/40" aria-hidden="true">
                /
              </span>
              <span className="text-[#4ED4A4]">Find Expertise</span>
            </nav>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight text-white leading-[1.06]">
              Find Expertise
            </h1>

            <p className="text-lg sm:text-xl lg:text-[22px] text-white/90 leading-snug max-w-2xl font-normal">
              Explore independent professionals, firms and services, and choose
              the discovery path that fits your need.
            </p>

            <p className="text-xs sm:text-sm text-white/65 leading-relaxed max-w-xl font-normal">
              ZoikoRum provides marketplace and professional-engagement
              infrastructure. Independent providers supply the services.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/professionals"
                className="inline-flex items-center justify-center rounded-full bg-[#53D8A8] px-6 py-3 text-sm font-semibold text-[#071614] hover:bg-[#62E2B4] transition-colors"
              >
                Browse Professionals
              </Link>

              <Link
                href="/requirements/new"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:border-white/45 hover:bg-white/[0.08] transition-colors"
              >
                Post a Requirement
              </Link>
            </div>
          </div>

          {/* 3-Column Discovery Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-stretch">
            {DISCOVERY_CARDS.map((card) => (
              <article
                key={card.title}
                className="rounded-3xl bg-white border border-black/10 shadow-[0_12px_32px_#00000014] overflow-hidden flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] bg-[#182422] overflow-hidden">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-[#0E5A44]">
                      {card.eyebrow}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#102029]">
                      {card.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#091514] hover:bg-[#142725] px-5 py-2.5 text-xs font-semibold text-white transition-colors group"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Secondary Intent Cards Section */}
      <section
        id="find-expertise-secondary"
        className="w-full bg-[#F5F5F2] pt-2 pb-16 sm:pb-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECONDARY_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-2xl bg-[#DCEBE7] hover:bg-[#D2E4DF] border border-[#0E5A44]/10 p-6 sm:p-7 flex flex-col gap-2 transition-colors"
            >
              <span className="text-xs font-medium text-[#0E5A44]">
                {card.eyebrow}
              </span>
              <h2 className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-[#102029]">
                <span>{card.title}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </h2>
              <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
