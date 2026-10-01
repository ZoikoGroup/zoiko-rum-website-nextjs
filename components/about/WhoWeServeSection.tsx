"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface AudienceCard {
  id: string;
  side: "buyer" | "professional";
  sideLabel: string;
  title: string;
  need: string;
  provides: string;
}

const audienceCards: AudienceCard[] = [
  {
    id: "individuals",
    side: "buyer",
    sideLabel: "Buyer side",
    title: "Individuals & founders",
    need: "A credible way to find vetted talent quickly without enterprise complexity.",
    provides: "Clear scopes, verified professionals, payment protection and milestone-based sign-offs.",
  },
  {
    id: "growing-biz",
    side: "buyer",
    sideLabel: "Buyer side",
    title: "Growing businesses",
    need: "Reliable expertise across legal, financial, tech and strategy as they scale.",
    provides: "Vetted professionals, engagement records, milestones and repeatable workflows.",
  },
  {
    id: "enterprise",
    side: "buyer",
    sideLabel: "Buyer side",
    title: "Enterprise buyers",
    need: "Procurement-grade visibility, approvals, policy controls and evidence.",
    provides: "Governed professional engagement infrastructure and enterprise access.",
  },
  {
    id: "procurement",
    side: "buyer",
    sideLabel: "Buyer side",
    title: "Procurement, Finance, Legal & Operations",
    need: "Clear authority, spend, contractual and delivery records.",
    provides: "Approval controls, contracts, milestones, payment records and exports.",
  },
  {
    id: "firms",
    side: "professional",
    sideLabel: "Professional side",
    title: "Professional-services firms",
    need: "A channel for qualified demand without reducing complex services to anonymous gigs.",
    provides: "Firm presence, professional profiles, governed proposals and engagements.",
  },
  {
    id: "independents",
    side: "professional",
    sideLabel: "Professional side",
    title: "Independent professionals",
    need: "Credibility, suitable opportunities and clearer protection around scope and payment.",
    provides: "Vetted profile, structured engagement, milestones, records and reputation signals.",
  },
];

export default function WhoWeServeSection() {
  const [activeFilter, setActiveFilter] = useState<"all" | "buyer" | "professional">("all");

  const filteredCards = audienceCards.filter((card) => {
    if (activeFilter === "all") return true;
    return card.side === activeFilter;
  });

  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-28 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-base font-semibold tracking-wide">
              Who Zoikorum serves
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] lg:leading-[53px] tracking-tight mb-8">
            Built for both sides of high-value professional work.
          </h2>

          {/* 3 Top Category Banners */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            
            <div className="relative h-[220px] rounded-3xl overflow-hidden shadow-sm border border-zinc-300 group bg-slate-900">
              <Image
                src="/images/about-us/Gradient (18).png"
                alt="Buyers and growing businesses"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-xs uppercase font-bold text-emerald-300 tracking-wider">For Clients</span>
                <h4 className="text-xl font-bold">Growing & Enterprise Buyers</h4>
              </div>
            </div>

            <div className="relative h-[220px] rounded-3xl overflow-hidden shadow-sm border border-zinc-300 group bg-slate-900">
              <Image
                src="/images/about-us/Gradient (19).png"
                alt="Procurement and enterprise governance teams"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-xs uppercase font-bold text-emerald-300 tracking-wider">For Governance</span>
                <h4 className="text-xl font-bold">Procurement & Legal Teams</h4>
              </div>
            </div>

            <div className="relative h-[220px] rounded-3xl overflow-hidden shadow-sm border border-zinc-300 group bg-slate-900">
              <Image
                src="/images/about-us/Gradient (20).png"
                alt="Independent professionals and consulting firms"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-xs uppercase font-bold text-emerald-300 tracking-wider">For Providers</span>
                <h4 className="text-xl font-bold">Firms & Independent Experts</h4>
              </div>
            </div>

          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-6 py-2.5 rounded-[999px] text-sm font-semibold transition-all ${
                activeFilter === "all"
                  ? "bg-gray-900 text-white shadow-sm"
                  : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-300"
              }`}
            >
              All Audiences
            </button>
            <button
              onClick={() => setActiveFilter("buyer")}
              className={`px-6 py-2.5 rounded-[999px] text-sm font-semibold transition-all ${
                activeFilter === "buyer"
                  ? "bg-gray-900 text-white shadow-sm"
                  : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-300"
              }`}
            >
              Buyers & Organizations
            </button>
            <button
              onClick={() => setActiveFilter("professional")}
              className={`px-6 py-2.5 rounded-[999px] text-sm font-semibold transition-all ${
                activeFilter === "professional"
                  ? "bg-gray-900 text-white shadow-sm"
                  : "bg-white text-gray-700 hover:bg-zinc-100 border border-zinc-300"
              }`}
            >
              Professionals & Firms
            </button>
          </div>

        </div>

        {/* 6 Audience Cards Grid (3 columns on lg, 2 on md, 1 on sm) */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence>
            {filteredCards.map((card) => (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl p-7 lg:p-8 border border-zinc-300 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-sm flex flex-col justify-between min-h-[460px]"
              >
                <div>
                  <div className="inline-block px-3 py-1 rounded-[999px] bg-gray-200 text-xs font-semibold mb-6 text-emerald-800">
                    {card.sideLabel}
                  </div>
                  <h3 className="text-gray-900 text-xl font-bold leading-8 mb-6">
                    {card.title}
                  </h3>

                  <div className="space-y-6">
                    <div>
                      <div className="text-gray-600 text-xs font-bold leading-5 uppercase tracking-wider mb-2">
                        What they need
                      </div>
                      <p className="text-gray-900 text-base font-normal leading-6">
                        {card.need}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-zinc-100">
                      <div className="text-gray-600 text-xs font-bold leading-5 uppercase tracking-wider mb-2">
                        What Zoikorum provides
                      </div>
                      <p className="text-emerald-800 text-base font-semibold leading-6">
                        {card.provides}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
