"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type FilterType = "all" | "buyer" | "professional";

interface AudienceCard {
  id: string;
  side: "buyer" | "professional";
  sideBadge: string;
  badgeTextColor: string;
  title: React.ReactNode;
  need: string;
  provides: string;
}

const audienceCards: AudienceCard[] = [
  {
    id: "individuals",
    side: "buyer",
    sideBadge: "Buyer side",
    badgeTextColor: "text-emerald-800",
    title: "Individuals & founders",
    need: "Fast access to credible specialist expertise without relying entirely on personal networks.",
    provides: "Discovery, trust signals, structured scope, contracting and payment workflows.",
  },
  {
    id: "growing-biz",
    side: "buyer",
    sideBadge: "Buyer side",
    badgeTextColor: "text-emerald-800",
    title: "Growing businesses",
    need: "Expertise on demand with clearer commercial control.",
    provides: "Vetted professionals, engagement records, milestones and repeatable workflows.",
  },
  {
    id: "enterprise",
    side: "buyer",
    sideBadge: "Buyer side",
    badgeTextColor: "text-emerald-800",
    title: "Enterprise buyers",
    need: "Procurement-grade visibility, approvals, policy controls and evidence.",
    provides: "Governed professional engagement infrastructure and enterprise access.",
  },
  {
    id: "procurement",
    side: "buyer",
    sideBadge: "Buyer side",
    badgeTextColor: "text-emerald-800",
    title: (
      <>
        Procurement, Finance,<br />Legal &amp; Operations
      </>
    ),
    need: "Clear authority, spend, contractual and delivery records.",
    provides: "Approval controls, contracts, milestones, payment records and exports.",
  },
  {
    id: "firms",
    side: "professional",
    sideBadge: "Professional side",
    badgeTextColor: "text-gray-700",
    title: "Professional-services firms",
    need: "A channel for qualified demand without reducing complex services to anonymous gigs.",
    provides: "Firm presence, professional profiles, governed proposals and engagements.",
  },
  {
    id: "independents",
    side: "professional",
    sideBadge: "Professional side",
    badgeTextColor: "text-gray-700",
    title: "Independent professionals",
    need: "Credibility, suitable opportunities and clearer protection around scope and payment.",
    provides: "Vetted profile, structured engagement, milestones, records and reputation signals.",
  },
];

export default function WhoWeServeSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredCards = audienceCards.filter((card) => {
    if (activeFilter === "all") return true;
    return card.side === activeFilter;
  });

  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Top Header Row with Title on Left and Filter Pills on Right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-0.5 bg-teal-700 rounded-xs" />
              <span className="text-emerald-800 text-base font-semibold font-['Schibsted_Grotesk'] leading-6">
                Who Zoikorum serves
              </span>
            </div>
            <h2 className="text-gray-900 text-4xl sm:text-5xl font-bold font-['Schibsted_Grotesk'] leading-[1.1] sm:leading-[53px] tracking-tight">
              Built for both sides<br />of the engagement.
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all duration-200 outline outline-1 outline-offset-[-1px] ${
                activeFilter === "all"
                  ? "bg-gray-900 text-white outline-gray-900 shadow-sm"
                  : "bg-white text-gray-700 outline-zinc-300 hover:bg-stone-50"
              }`}
            >
              Everyone
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("buyer")}
              className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all duration-200 outline outline-1 outline-offset-[-1px] ${
                activeFilter === "buyer"
                  ? "bg-gray-900 text-white outline-gray-900 shadow-sm"
                  : "bg-white text-gray-700 outline-zinc-300 hover:bg-stone-50"
              }`}
            >
              Buyers
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("professional")}
              className={`h-11 px-5 rounded-[999px] text-base font-medium font-['Schibsted_Grotesk'] leading-6 transition-all duration-200 outline outline-1 outline-offset-[-1px] ${
                activeFilter === "professional"
                  ? "bg-gray-900 text-white outline-gray-900 shadow-sm"
                  : "bg-white text-gray-700 outline-zinc-300 hover:bg-stone-50"
              }`}
            >
              Professionals &amp; firms
            </button>
          </div>
        </div>

        {/* 3 Images Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12 sm:mb-14">
          <div className="relative h-56 rounded-3xl overflow-hidden bg-neutral-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm">
            <Image
              src="/images/about-us/Gradient (18).png"
              alt="Founders and professionals discussing engagements"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-radial-[at_78%_12%] from-white/40 to-white/0 to-55% pointer-events-none" />
          </div>

          <div className="relative h-56 rounded-3xl overflow-hidden bg-gray-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm">
            <Image
              src="/images/about-us/Gradient (19).png"
              alt="Business and legal team collaborating"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-radial-[at_78%_12%] from-white/40 to-white/0 to-55% pointer-events-none" />
          </div>

          <div className="relative h-56 rounded-3xl overflow-hidden bg-stone-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm">
            <Image
              src="/images/about-us/Gradient (20).png"
              alt="Specialist expert at work in lab workshop"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-radial-[at_78%_12%] from-white/40 to-white/0 to-55% pointer-events-none" />
          </div>
        </div>

        {/* 6 Audience Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence>
            {filteredCards.map((card) => (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl p-[27px] outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm flex flex-col justify-between min-h-[420px]"
              >
                <div>
                  {/* Badge */}
                  <div className="inline-flex items-center px-2.5 py-1 rounded-[999px] bg-gray-200 mb-4">
                    <span
                      className={`text-xs font-semibold font-['Schibsted_Grotesk'] leading-4 ${card.badgeTextColor}`}
                    >
                      {card.sideBadge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-gray-900 text-xl font-bold font-['Schibsted_Grotesk'] leading-8 mb-5 min-h-[32px] sm:min-h-[56px] flex items-center">
                    {card.title}
                  </h3>

                  {/* What they need */}
                  <div className="mb-5">
                    <div className="text-gray-600 text-xs font-bold font-['Schibsted_Grotesk'] leading-5 mb-1.5 uppercase tracking-wide">
                      What they need
                    </div>
                    <p className="text-gray-900 text-base font-normal font-['Schibsted_Grotesk'] leading-6">
                      {card.need}
                    </p>
                  </div>
                </div>

                {/* What Zoikorum provides */}
                  <div className="text-gray-600 text-xs font-bold font-['Schibsted_Grotesk'] leading-5 mb-1.5 uppercase tracking-wide">
                    What Zoikorum provides
                  </div>
                  <p className="text-emerald-800 text-base font-semibold font-['Schibsted_Grotesk'] leading-6">
                    {card.provides}
                  </p>
                
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
