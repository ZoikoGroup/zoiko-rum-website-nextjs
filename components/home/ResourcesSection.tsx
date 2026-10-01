"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container, SweepLink } from "@/components/shared";

const resourceTabs = [
  { id: "buyer", label: "Buyer guides" },
  { id: "professional", label: "Professional guides" },
  { id: "enterprise", label: "Enterprise" },
  { id: "insights", label: "Category insights" },
  { id: "templates", label: "Templates" },
];

const resources = [
  {
    id: "brief-guide",
    tag: "Guide",
    title: "How to write a professional-services brief",
    image: "/images/home/Gradient (13).png",
    category: "buyer",
    href: "/resources/write-brief",
  },
  {
    id: "evaluate-proposals",
    tag: "Guide",
    title: "How to evaluate proposals side by side",
    image: "/images/home/Gradient (14).png",
    category: "buyer",
    href: "/resources/evaluate-proposals",
  },
  {
    id: "design-milestones",
    tag: "Guide",
    title: "Designing milestones that are easy to accept",
    image: "/images/home/Gradient (15).png",
    category: "buyer",
    href: "/resources/design-milestones",
  },
  {
    id: "scope-checklist",
    tag: "Checklist",
    title: "Before you sign: a scope checklist",
    image: "/images/home/Gradient (16).png",
    category: "buyer",
    href: "/resources/scope-checklist",
  },
];

export default function ResourcesSection() {
  const [activeTab, setActiveTab] = useState("buyer");

  const filtered = resources.filter((res) => {
    if (activeTab === "buyer") return true;
    return res.category === activeTab;
  });

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-28 border-b border-gray-200/70">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-gray-100">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-5 h-0.5 bg-[#0B6E69] rounded-sm" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0B6E69]">
                Knowledge and resources
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
              Make better professional-<br />services decisions.
            </h2>
          </div>

          <SweepLink
            href="/resources"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:border-gray-900"
            fillClassName="bg-[#0B1520]"
            hoverTextClassName="group-hover/sweep:text-white"
          >
            <span>Visit the resource library</span>
          </SweepLink>
        </div>

        {/* Filter Tabs matching Figma */}
        <div className="mt-8 flex gap-6 overflow-x-auto pb-3 border-b border-gray-200 scrollbar-none">
          {resourceTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 pb-2 text-sm font-semibold transition-all duration-200 ${
                  isActive ? "text-[#0A1A24]" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeResourceTab"
                    className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#0B6E69]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 4 Cards Grid matching Figma */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={item.href}
                  className="group flex flex-col h-full rounded-3xl border border-gray-200 bg-white p-3 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Body matching Figma */}
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <p className="text-xs font-semibold text-[#0B6E69] uppercase tracking-wider">
                        {item.tag}
                      </p>
                      <h3 className="mt-2 text-base font-bold text-gray-950 group-hover:text-[#0B6E69] transition-colors font-['Schibsted_Grotesk'] leading-snug">
                        {item.title}
                      </h3>
                    </div>

                  
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
