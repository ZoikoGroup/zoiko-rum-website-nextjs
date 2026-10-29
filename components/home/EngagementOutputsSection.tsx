"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";
import { ChevronDown } from "lucide-react";

const outputCards = [
  {
    category: "Trust",
    title: "Verification record",
    description: "Due diligence and trust clarity.",
    href: "/records-and-exports",
  },
  {
    category: "Commercial",
    title: "Engagement dossier",
    description: "One coherent commercial record.",
    href: "/records-and-exports",
  },
  {
    category: "Financial",
    title: "Payment record",
    description: "Reconciliation and financial traceability.",
    href: "/records-and-exports",
  },
  {
    category: "Resolution",
    title: "Dispute record",
    description: "Structured evidence when things go wrong.",
    href: "/records-and-exports",
  },
  {
    category: "Enterprise",
    title: "Audit export",
    description: "Enterprise audit, review and recordkeeping.",
    href: "/records-and-exports",
  },
];

export default function EngagementOutputsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-28 border-b border-gray-200/70">
      <Container>
        {/* Header with Arrow Controls matching Figma */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-gray-100">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0B6E69]">
                Engagement outputs
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
              What a completed<br />engagement leaves behind.
            </h2>
          </div>

          {/* Carousel Arrows matching Figma */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollLeft}
              aria-label="Scroll left"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-100 transition-colors"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={scrollRight}
              aria-label="Scroll right"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-100 transition-colors"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* 5 Cards Horizontal Scroll Carousel matching Figma */}
        <div
          ref={scrollRef}
          className="mt-8 flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x"
        >
          {outputCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="min-w-[280px] sm:min-w-[310px] flex-1 flex flex-col justify-between rounded-3xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 snap-start"
            >
              <div>
                {/* Card Top Category Pill Header */}
                <div className="px-5 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                  <span className="rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-800">
                    {card.category}
                  </span>
                  <svg className="h-4 w-4 text-[#0B6E69]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-950 font-['Schibsted_Grotesk']">
                    {card.title}
                  </h3>

                  {/* Placeholder lines representing document contents */}
                  <div className="mt-4 space-y-2">
                    <div className="h-2 w-48 bg-gray-100 rounded-sm" />
                    <div className="h-2 w-40 bg-gray-100 rounded-sm" />
                    <div className="h-2 w-44 bg-gray-100 rounded-sm" />
                    <div className="h-2 w-32 bg-gray-100 rounded-sm" />
                  </div>

                  <p className="mt-4 text-sm text-gray-600 font-normal">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Link matching Figma */}
              <div className="p-6 pt-0">
                <SweepLink
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E69] hover:text-[#085551]"
                  fillClassName="bg-cyan-50"
                  hoverTextClassName="group-hover/sweep:text-[#085551]"
                >
                  <span>What it contains</span>
<ChevronDown/>                </SweepLink>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button matching Figma */}
        <div className="mt-8">
          <SweepLink
            href="/records-and-exports"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A1A24] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300"
            fillClassName="bg-[#10D096]"
            hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
          >
            <span>Explore engagement records</span>
          </SweepLink>
        </div>
      </Container>
    </section>
  );
}
