"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface GuideCard {
  readonly title: string;
  readonly question: string;
  readonly href: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

interface ReadingTrack {
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly {
    readonly label: string;
    readonly href: string;
  }[];
}

const GUIDE_CARDS: readonly GuideCard[] = [
  {
    title: "Define your need",
    question: "What problem am I solving, and what outcome matters?",
    href: "#guide-define-need",
    imageSrc: "/images/buyer-guides/3.png",
    imageAlt: "Planner mapping out requirements on a wall board",
  },
  {
    title: "Find expertise",
    question: "Which type of professional expertise fits my need?",
    href: "/for-buyers/find-expertise",
    imageSrc: "/images/buyer-guides/4.png",
    imageAlt: "Buyer reviewing notes at a desk while considering options",
  },
  {
    title: "Evaluate professionals",
    question: "How can I assess a professional or firm?",
    href: "/for-buyers/compare-professionals",
    imageSrc: "/images/buyer-guides/5.png",
    imageAlt: "Colleagues reviewing project drawings and credentials",
  },
  {
    title: "Review proposals",
    question: "What should I compare across proposals?",
    href: "/for-buyers/request-proposals",
    imageSrc: "/images/buyer-guides/6.png",
    imageAlt: "Two reviewers comparing written proposals beside a laptop",
  },
  {
    title: "Understand payments",
    question: "What payment terms and protections should I review?",
    href: "/for-buyers/payment-protection",
    imageSrc: "/images/buyer-guides/7.png",
    imageAlt: "Contract agreement and reference book reviewed at a desk",
  },
  {
    title: "Manage delivery",
    question: "How should work, reviews and handover be organized?",
    href: "#guide-manage-delivery",
    imageSrc: "/images/buyer-guides/8.png",
    imageAlt: "Specialist reviewing site plans during delivery",
  },
] as const;

const READING_TRACKS: readonly ReadingTrack[] = [
  {
    title: "New to hiring professionals",
    subtitle: "Read these three in order.",
    items: [
      {
        label: "How to write a clear professional services brief",
        href: "#brief-guide",
      },
      {
        label: "How to find relevant professional expertise",
        href: "/for-buyers/find-expertise",
      },
      {
        label: "Questions to ask before engaging a professional",
        href: "#pre-engagement-questions",
      },
    ],
  },
  {
    title: "Already talking to providers",
    subtitle: "Pick up from here.",
    items: [
      {
        label: "A practical checklist for comparing proposals",
        href: "/for-buyers/request-proposals",
      },
      {
        label: "Payment questions to ask before starting an engagement",
        href: "/for-buyers/payment-protection",
      },
      {
        label: "Managing deliverables and milestones",
        href: "#guide-manage-delivery",
      },
    ],
  },
] as const;

export default function BuyerGuidesOverviewSection() {
  return (
    <section
      id="buyer-guides-overview"
      className="w-full bg-white py-16 sm:py-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
            What do you need help with?
          </h2>
          <p className="text-sm text-[#52605D]">
            Six short guides, all on this page. Pick the question you&apos;re
            asking now.
          </p>
        </div>

        {/* 3x2 Guide Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {GUIDE_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex flex-col gap-3.5"
            >
              <div className="relative w-full aspect-[16/9.5] rounded-2xl overflow-hidden bg-[#182422]">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-sm sm:text-base font-bold text-[#102029] group-hover:text-[#0E5A44] transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-[#52605D] leading-relaxed">
                  {card.question}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Guided Reading Tracks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          {READING_TRACKS.map((track) => (
            <div
              key={track.title}
              className="rounded-2xl bg-[#DCEBE6] p-6 sm:p-8 flex flex-col gap-4"
            >
              <div className="flex flex-col gap-0.5">
                <h3 className="text-base sm:text-lg font-bold text-[#102029]">
                  {track.title}
                </h3>
                <p className="text-xs text-[#52605D]">{track.subtitle}</p>
              </div>

              <ul className="divide-y divide-[#0E5A44]/15 border-t border-[#0E5A44]/15">
                {track.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="block py-3.5 text-xs sm:text-sm font-medium text-[#0E5A44] hover:text-[#094333] hover:underline transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}