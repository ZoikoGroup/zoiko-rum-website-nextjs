"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PolicyRow {
  label: string;
  value: string;
  mono: boolean;
  pill?: boolean;
}

interface StepItem {
  id: string;
  title: string;
  desc: string;
  img: string;
}

const TABS = ["Current", "Stale scope", "Channel unavailable"] as const;

const POLICY_ROWS: PolicyRow[] = [
  { label: "POLICY", value: "[Policy title] · v[n]", mono: false },
  { label: "POLICY STATUS", value: "CURRENT", mono: true, pill: true },
  { label: "CHANNEL", value: "[APPROVED SECURITY-OWNED CHANNEL]", mono: true },
  { label: "SCOPE", value: "CURRENT · PER POLICY V[N]", mono: true },
  { label: "UPDATED", value: "[effective date]", mono: false },
];

const STEPS: StepItem[] = [
  {
    id: "01",
    title: "Review the policy",
    desc: "Current version, scope and testing conditions — before you test.",
    img: "/images/res/1.png",
  },
  {
    id: "02",
    title: "Check the scope",
    desc: "Unknown or unlisted assets are never assumed authorized.",
    img: "/images/res/2.png",
  },
  {
    id: "03",
    title: "Report safely",
    desc: "Minimum useful detail — no secrets or unnecessary data.",
    img: "/images/res/3.png",
  },
];

export default function ResponsibleDisclosureHero() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Current");

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#111827] antialiased py-12 px-4 sm:px-8 lg:px-12">
      <section className="mx-auto max-w-7xl flex flex-col gap-12">
        {/* Top Hero Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Heading & Description */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Tagline Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-[11px] font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SECURITY &amp; PRIVACY · RESPONSIBLE DISCLOSURE
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-[52px] lg:text-[56px] font-semibold tracking-tight leading-[1.06] text-[#111827] max-w-2xl mb-6">
              Report a potential security vulnerability{" "}
              <span className="text-[#0E5A44]">through the right channel.</span>
            </h1>

            {/* Description Body */}
            <p className="text-xs sm:text-sm text-[#6B7280] font-normal leading-relaxed max-w-xl mb-8">
              Responsible Disclosure is the security route for potential
              ZoikoRum platform vulnerabilities. Review the current policy and
              scope before testing or submitting technical detail, and use only
              the reporting channel shown as current on this page.
            </p>

            {/* Action Button Group */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#report"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E5A44] hover:bg-[#0A4634] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white transition-colors shadow-xs"
              >
                Report a Security Vulnerability
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
              <Link
                href="#policy"
                className="inline-flex items-center justify-center rounded-xl border border-black/15 bg-white hover:bg-gray-50 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#111827] transition-colors shadow-2xs"
              >
                Read Reporting Policy
              </Link>
            </div>
          </div>

          {/* Right Column: Dark Policy Card Box */}
          <aside className="lg:col-span-5 bg-[#0F151B] rounded-[28px] p-6 text-white border border-white/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between">
            {/* Header inside Card */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-xs sm:text-sm font-bold text-white">
                  Reporting channel &amp; policy
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#9ED6CF]">
                  SOURCE: SECURITY
                </span>
              </div>

              {/* State Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-4 mb-4">
                {TABS.map((t) => {
                  const selected = tab === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`rounded-full px-3 py-1 text-[11px] font-mono font-medium transition-all cursor-pointer ${
                        selected
                          ? "bg-white text-[#111827] font-bold shadow-xs"
                          : "bg-transparent text-gray-400 hover:text-white border border-white/15"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>

              {/* Policy Rows Table */}
              <div className="divide-y divide-white/10">
                {POLICY_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-12 items-center py-2.5 gap-2 text-xs"
                  >
                    <span className="col-span-4 font-mono text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      {row.label}
                    </span>
                    <div className="col-span-8 flex justify-start">
                      {row.pill ? (
                        <span className="inline-block rounded-full bg-[#E1EDE8] px-3 py-0.5 font-mono text-[10px] font-bold text-[#0E5A44]">
                          {row.value}
                        </span>
                      ) : (
                        <span
                          className={
                            row.mono
                              ? "font-mono text-[11px] text-gray-200"
                              : "text-xs font-medium text-white"
                          }
                        >
                          {row.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card Footer Action */}
            <div className="mt-8 pt-4 border-t border-white/10 flex flex-col gap-2">
              <Link
                href="#report"
                className="w-full inline-flex items-center justify-center rounded-xl bg-white hover:bg-gray-100 px-5 py-3 text-xs sm:text-sm font-semibold text-[#111827] transition-colors shadow-xs"
              >
                Report a Security Vulnerability
              </Link>
              <p className="text-[10px] font-mono text-gray-400">
                A reporting channel doesn&apos;t itself authorize testing.
              </p>
            </div>
          </aside>
        </div>

        {/* Bottom Steps Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className="group relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 flex flex-col justify-end p-6"
            >
              {/* Background Image Container */}
              <div className="absolute inset-0">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

              {/* Step Content */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-4xl font-mono font-bold text-white/40 group-hover:text-white transition-colors mb-2">
                  {s.id}
                </span>

                <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                  {s.title}
                </h3>

                <p className="text-xs text-gray-300 font-normal leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
