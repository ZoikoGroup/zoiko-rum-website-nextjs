"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, FileText, Package, MessageSquare, Info } from "lucide-react";

const evidenceSources = [
  { icon: FileText, label: "SOW v4", source: "Contracts" },
  { icon: Package, label: "Deliverable · sub. 2", source: "Milestones" },
  { icon: MessageSquare, label: "Review thread", source: "Messages" },
];

const timeline = [
  { title: "Case filed", meta: "Buyer · [time]" },
  { title: "Response submitted", meta: "Professional · [time]" },
  { title: "Evidence requested", meta: "Case operations" },
];

const glass =
  "bg-white/90 backdrop-blur-sm rounded-[20px] outline outline-1 outline-offset-[-1px] outline-white/60 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.45)]";

export function DisputeHero() {
  return (
    <section className="bg-[#F6F5F2] pt-6 sm:pt-8 pb-12">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden bg-[#10161C]">
          <Image
            src="/images/dispute-resolution/team-record-table.webp"
            alt="A team reviewing an engagement record together around a table"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-tr from-[#10161C]/90 via-[#10161C]/75 to-[#10161C]/30" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 p-6 sm:p-10 lg:px-14 lg:py-24">
            {/* Left Column: Title, Narrative & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-start"
            >
              <div className="flex items-center gap-2.5 mb-5 text-[#9ED3C8]">
                <span className="w-4 h-px bg-[#9ED3C8]" />
                <span className="text-xs font-mono uppercase tracking-widest">
                  Payment Protection · Dispute Resolution
                </span>
              </div>

              <h1 className="text-white text-[40px] sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-[0.96] mb-6">
                Resolve
                <br />
                disputes with
                <br />
                the <span className="text-[#9ED3C8]">engagement</span>
                <br />
                <span className="text-[#9ED3C8]">record in view.</span>
              </h1>

              <p className="text-white/85 text-base sm:text-lg leading-7 max-w-[600px] mb-8">
                ZoikoRum is designed to connect a dispute to the scope, versions, messages,
                deliverables, acceptance decisions and relevant payment state behind the engagement —
                so the applicable process can proceed with clearer evidence and a traceable record.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <Link
                  href="#how-it-works"
                  className="min-h-11 px-5 bg-white hover:bg-stone-100 text-[#0F151B] text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
                >
                  See how dispute resolution works
                </Link>
                <Link
                  href="/contact"
                  className="min-h-11 px-5 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-white/25 hover:bg-white/10 text-white text-base inline-flex items-center transition-colors"
                >
                  Get dispute support
                </Link>
              </div>

              <div className="max-w-[500px] pt-4 border-t border-white/20 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#9ED3C8] shrink-0 mt-0.5" />
                <p className="text-white/80 text-sm leading-5">
                  Available process, mediation or other resolution routes, payment treatment and
                  timing vary by governing terms, program and jurisdiction.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Glass Case Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="lg:self-center flex flex-col gap-4"
            >
              {/* Case header */}
              <div className={`${glass} p-4 flex flex-col gap-2.5`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[#6B7280] text-xs font-mono uppercase tracking-wide">
                    Case DR-•••• · Example
                  </span>
                  <span className="pl-1.5 pr-2.5 py-0.5 bg-[#FBEFDC] rounded-full outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-xs font-mono uppercase tracking-wide inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    Evidence gathering
                  </span>
                </div>
                <div>
                  <div className="text-[#0F151B] text-base font-semibold leading-7">Finance Transformation</div>
                  <div className="text-[#5A6169] text-xs leading-5">
                    Disputed: Milestone 2 · SOW v4 · Facilitated review
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Buyer", "Professional", "Opened [date]"].map((chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-0.5 bg-white rounded-full outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] text-[#5A6169] text-xs leading-5"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                {/* Evidence sources */}
                <div className={`${glass} p-4`}>
                  <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide mb-1.5">
                    Evidence sources
                  </div>
                  <ul className="divide-y divide-[#E6E1D8]">
                    {evidenceSources.map(({ icon: Icon, label, source }) => (
                      <li key={label} className="py-2 flex items-center gap-2.5">
                        <span className="size-6 bg-[#E2EFEC] rounded-lg flex items-center justify-center shrink-0">
                          <Icon className="w-3 h-3 text-[#0B6E69]" />
                        </span>
                        <span className="text-[#0F151B] text-sm flex-1 min-w-0 truncate">{label}</span>
                        <span className="text-[#6B7280] text-xs font-mono">{source}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Timeline */}
                <div className={`${glass} p-4`}>
                  <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide mb-2">Timeline</div>
                  <ol>
                    {timeline.map((t, idx) => (
                      <li key={t.title} className="relative pl-6 pb-3 last:pb-0">
                        {idx < timeline.length - 1 && (
                          <span className="absolute left-[5px] top-3.5 bottom-0 w-px bg-[#D9D2C5]" />
                        )}
                        <span className="absolute left-0 top-1 size-2.5 rounded-full border-2 border-[#0B6E69] bg-white" />
                        <div className="text-[#0F151B] text-xs leading-5">{t.title}</div>
                        <div className="text-[#5A6169] text-xs leading-4">{t.meta}</div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Payment state */}
              <div className={`${glass} p-4 flex flex-col sm:flex-row sm:items-center gap-3`}>
                <div className="flex-1">
                  <div className="text-[#6B7280] text-xs font-mono uppercase tracking-wide">
                    Payment state · source: Payment Protection
                  </div>
                  <div className="text-[#0F151B] text-base font-medium leading-6 mt-1">
                    Release restricted · dispute hold
                  </div>
                  <div className="text-[#5A6169] text-xs leading-5">Last update [timestamp]</div>
                </div>
                <Link
                  href="#payment"
                  className="self-start sm:self-center min-h-9 px-3 bg-[#0F151B] rounded-lg text-white text-xs inline-flex items-center hover:bg-[#1E2730] transition-colors"
                >
                  Why is this held?
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DisputeHero;
