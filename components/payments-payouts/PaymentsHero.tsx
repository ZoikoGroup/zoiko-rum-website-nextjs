"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

type Tone = "teal" | "amber" | "red";

const toneClass: Record<Tone, string> = {
  teal: "bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]",
  amber: "bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]",
  red: "bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]",
};

interface Scenario {
  label: string;
  payment: { badge: [string, Tone]; rows: [string, string][] };
  dependencies: { label: string; value: string; ok: boolean }[];
  payout: { badge: [string, Tone]; rows: [string, string][] };
}

const scenarios: Scenario[] = [
  {
    label: "Funded · awaiting acceptance",
    payment: {
      badge: ["Confirmed", "teal"],
      rows: [
        ["Amount", "[Configured from engagement]"],
        ["Funding state", "Confirmed"],
        ["Release readiness", "Blocked · acceptance pending"],
        ["Last updated", "[timestamp]"],
      ],
    },
    dependencies: [
      { label: "Contract version", value: "Current · v4", ok: true },
      { label: "Milestone", value: "Pending acceptance", ok: false },
      { label: "Approval", value: "Complete", ok: true },
      { label: "Hold / dispute", value: "Clear", ok: true },
    ],
    payout: {
      badge: ["Not ready", "amber"],
      rows: [
        ["Payout profile", "Complete"],
        ["Payout state", "Waiting on release"],
        ["Destination", "•••• 4021"],
        ["Last updated", "[timestamp]"],
      ],
    },
  },
  {
    label: "Released · payout processing",
    payment: {
      badge: ["Released", "teal"],
      rows: [
        ["Amount", "[Configured from engagement]"],
        ["Funding state", "Confirmed"],
        ["Release readiness", "Released"],
        ["Last updated", "[timestamp]"],
      ],
    },
    dependencies: [
      { label: "Contract version", value: "Current · v4", ok: true },
      { label: "Milestone", value: "Accepted", ok: true },
      { label: "Approval", value: "Complete", ok: true },
      { label: "Hold / dispute", value: "Clear", ok: true },
    ],
    payout: {
      badge: ["Processing", "amber"],
      rows: [
        ["Payout profile", "Complete"],
        ["Payout state", "Processing · not yet received"],
        ["Destination", "•••• 4021"],
        ["Last updated", "[timestamp]"],
      ],
    },
  },
  {
    label: "Dispute hold",
    payment: {
      badge: ["Held", "red"],
      rows: [
        ["Amount", "[Configured from engagement]"],
        ["Funding state", "Confirmed"],
        ["Release readiness", "Blocked · dispute hold"],
        ["Last updated", "[timestamp]"],
      ],
    },
    dependencies: [
      { label: "Contract version", value: "Current · v4", ok: true },
      { label: "Milestone", value: "Pending acceptance", ok: false },
      { label: "Approval", value: "Complete", ok: true },
      { label: "Hold / dispute", value: "Dispute open", ok: false },
    ],
    payout: {
      badge: ["On hold", "red"],
      rows: [
        ["Payout profile", "Complete"],
        ["Payout state", "Held · dispute"],
        ["Destination", "•••• 4021"],
        ["Last updated", "[timestamp]"],
      ],
    },
  },
];

const glass =
  "p-5 bg-white/[0.92] backdrop-blur-sm rounded-3xl outline outline-1 outline-offset-[-1px] outline-white/65 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.45)] flex flex-col";

const StateCard: React.FC<{ tag: string; title: string; badge: [string, Tone]; rows: [string, string][]; action: string }> = ({
  tag,
  title,
  badge,
  rows,
  action,
}) => (
  <div className={glass}>
    <div className="flex items-center justify-between gap-3">
      <span className="text-[#6B7280] text-xs font-mono uppercase tracking-wide">{tag}</span>
      <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
        Demo
      </span>
    </div>
    <div className="mt-2 flex items-center justify-between gap-3">
      <span className="text-[#0F151B] text-base font-semibold">{title}</span>
      <span className={`px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 ${toneClass[badge[1]]}`}>
        {badge[0]}
      </span>
    </div>
    <dl className="mt-2 divide-y divide-dashed divide-[#E6E1D8] flex-1">
      {rows.map(([k, v]) => (
        <div key={k} className="py-2 flex items-center justify-between gap-3 text-sm">
          <dt className="text-[#5A6169]">{k}</dt>
          <dd className={`text-[#0F151B] text-right ${v.startsWith("••••") ? "px-2 py-0.5 bg-[#EFEDE7] rounded-md font-mono text-xs" : "font-medium"}`}>
            {v}
          </dd>
        </div>
      ))}
    </dl>
    <button
      type="button"
      className="mt-3 self-start min-h-9 px-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-xs hover:bg-stone-50"
    >
      {action}
    </button>
  </div>
);

export function PaymentsHero() {
  const [active, setActive] = useState(0);
  const s = scenarios[active];

  return (
    <section className="bg-[#F6F5F2] pt-12 sm:pt-16 pb-12">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-2.5 mb-6 text-[#0B6E69]">
            <span className="w-4 h-px bg-[#0B6E69]" />
            <span className="text-xs font-mono uppercase tracking-widest">Payments &amp; Payouts</span>
          </div>
          <h1 className="max-w-[1100px] text-[#0F151B] text-[38px] sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.02] mb-6">
            Move from funding to professional payout with{" "}
            <span className="text-[#0B6E69]">every step accounted for.</span>
          </h1>
          <p className="max-w-[860px] text-[#5A6169] text-base sm:text-lg leading-7 mb-8">
            ZoikoRum connects supported payment actions to the engagement state that authorizes them —
            so buyers can understand funding and release, professionals can understand payout progress,
            and both sides retain a clear payment record.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="#how-it-works"
              className="min-h-11 px-5 bg-[#0B6E69] hover:bg-[#095c58] text-white text-base font-medium rounded-[10px] inline-flex items-center gap-2.5 transition-colors"
            >
              See How Payments Work
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/escrow-protection"
              className="min-h-11 px-5 bg-white hover:bg-stone-50 text-[#0F151B] text-base font-medium rounded-[10px] outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] inline-flex items-center transition-colors"
            >
              Explore Payment Protection
            </Link>
          </div>
        </motion.div>

        {/* Photo-backed state panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="relative mt-12 sm:mt-16 rounded-3xl sm:rounded-[36px] overflow-hidden bg-[#10161C]"
        >
          <Image
            src="/images/payments-payouts/team-reviewing-engagement-together.webp"
            alt="A buyer and professional team reviewing an engagement together"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#10161C]/50" />

          <div className="relative p-4 sm:p-8 lg:px-10 lg:pt-12 lg:pb-10">
            {/* Scenario pills */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center">
              {scenarios.map((sc, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={sc.label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(idx)}
                    className={`min-h-10 px-4 rounded-full outline outline-1 outline-offset-[-1px] backdrop-blur-xs text-sm whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? "bg-white outline-white text-[#0F151B]"
                        : "bg-[#10161C]/35 outline-white/40 text-white hover:bg-[#10161C]/55"
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              <StateCard
                tag="Buyer · Payment state"
                title="Payment state"
                badge={s.payment.badge}
                rows={s.payment.rows}
                action="View payment record"
              />

              {/* Shared dependencies */}
              <div className="p-5 bg-[#10161C]/[0.82] backdrop-blur-sm rounded-3xl outline outline-1 outline-offset-[-1px] outline-white/15 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.45)] flex flex-col md:order-last xl:order-none md:col-span-2 xl:col-span-1">
                <span className="text-[#9AAAB6] text-xs font-mono uppercase tracking-wide">Shared engagement dependencies</span>
                <span className="mt-2 text-white text-base font-semibold">Milestone 2</span>
                <ul className="mt-2 divide-y divide-white/10 flex-1">
                  {s.dependencies.map((d) => (
                    <li key={d.label} className="py-2 flex items-center gap-2.5 text-sm">
                      <span
                        className={`size-5 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                          d.ok ? "bg-[#173A37] text-[#9ED3C8]" : "bg-[#E2B26B]/15 text-[#E2B26B]"
                        }`}
                      >
                        {d.ok ? <Check className="w-3 h-3" /> : "!"}
                      </span>
                      <span className="flex-1 text-white">{d.label}</span>
                      <span className="text-[#C3CDD5] text-xs">{d.value}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#dependencies"
                  className="mt-3 self-start min-h-9 px-3 bg-white rounded-lg text-[#0F151B] text-xs inline-flex items-center hover:bg-stone-100"
                >
                  Why this state?
                </a>
              </div>

              <StateCard
                tag="Professional · Payout state"
                title="Payout state"
                badge={s.payout.badge}
                rows={s.payout.rows}
                action="View payout record"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PaymentsHero;
