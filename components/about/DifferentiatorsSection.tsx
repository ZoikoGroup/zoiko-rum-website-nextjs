"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  GitMerge, 
  ShieldCheck, 
  FileText, 
  WalletCards, 
  SlidersHorizontal, 
  FileCheck2, 
  TrendingUp, 
  Bot 
} from "lucide-react";

interface Differentiator {
  title: string;
  description: string;
  icon: React.ElementType;
}

const differentiators: Differentiator[] = [
  {
    title: "End-to-end lifecycle",
    description:
      "Discovery, contracting, delivery governance and records in one place rather than scattered across disconnected tools.",
    icon: GitMerge,
  },
  {
    title: "Verification before assumption",
    description:
      "Zoikorum distinguishes between what a professional says and what has been independently or procedurally verified. Status is explicit, current and understandable.",
    icon: ShieldCheck,
  },
  {
    title: "Contracts are operational, not archival",
    description:
      "The agreement, scope, milestones, approvals and changes form part of the active engagement record rather than a PDF everyone forgets.",
    icon: FileText,
  },
  {
    title: "Payment protection is linked to delivery state",
    description:
      "Where supported, funding and release are connected to milestones, acceptance, holds and dispute state rather than treated as an unrelated checkout event.",
    icon: WalletCards,
  },
  {
    title: "Enterprise controls without losing speed",
    description:
      "Organizations can apply approval and governance requirements while still accessing a broad marketplace of expertise.",
    icon: SlidersHorizontal,
  },
  {
    title: "Evidence by design",
    description:
      "Important actions create durable records: who acted, what changed, when it happened and under which authority or policy.",
    icon: FileCheck2,
  },
  {
    title: "Trust can evolve",
    description:
      "Verification, delivery history and other permitted signals can update a professional’s trust state over time rather than relying on a static badge.",
    icon: TrendingUp,
  },
  {
    title: "AI assists; accountable actors decide",
    description:
      "AI can improve discovery, summarization and workflow assistance, but consequential commercial, financial and governance decisions remain with defined human or policy authority.",
    icon: Bot,
  },
];

export default function DifferentiatorsSection() {
  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
            <span className="text-emerald-800 text-sm font-semibold tracking-wide uppercase">
              What makes Zoikorum different
            </span>
          </div>
          <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight max-w-[800px]">
            Eight structural differences that separate Zoikorum from traditional platforms.
          </h2>
        </div>

        {/* 8 Cards Grid (4 columns on lg, 2 on md, 1 on sm) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-3xl p-7 border border-zinc-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-start"
              >
                <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-800 mb-6">
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>
                <h3 className="text-gray-900 text-lg font-bold mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
