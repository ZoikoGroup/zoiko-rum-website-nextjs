"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const NEEDS = [
  "Finance leadership / planning",
  "Accounting work",
  "Audit preparation",
  "Transaction work",
  "Not sure",
  "Organization-wide",
  "ZolkoRurn payment issue",
] as const;

const SERVICE_AREAS = [
  { name: "CFO advisory", tag: "WHERE LIVE" },
  { name: "FP&A", tag: "WHERE LIVE" },
  { name: "Accounting", tag: "WHERE LIVE" },
  { name: "Audit support", tag: "4 AUDITS" },
  { name: "Transactions", tag: "8 SIMULATIONS" },
] as const;

export default function FinanceAccountingHero() {
  const [active, setActive] = useState<string>(NEEDS[0]);

  return (
    <main className="min-h-screen bg-[#f8f6f0] text-[#121826] font-sans antialiased">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-[11px] font-mono tracking-widest uppercase text-[#738071]">
              — SOLUTIONS — FINANCE &amp; ACCOUNTING
            </p>

            <h1 className="text-[42px] font-bold tracking-tight text-[#111827] leading-[1.08] sm:text-[52px]">
              Finance &amp; accounting expertise for work that needs{" "}
              <span className="text-[#0e5c46] block sm:inline">
                clear scope and accountable delivery.
              </span>
            </h1>

            <p className="mt-6 max-w-[500px] text-[13.5px] leading-relaxed text-[#525866]">
              Find independent finance and accounting professionals and firms
              across source-approved service areas such as CFO advisory,
              FP&amp;A, accounting, audit support and transactions. Compare
              visible trust evidence, define the engagement clearly, and carry
              approved work into contracts, payments and records.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:max-w-[420px]">
              <a
                href="#"
                className="inline-flex h-12 items-center justify-between rounded-lg bg-[#0d5d46] px-5 text-[13.5px] font-semibold text-white transition-all hover:bg-[#0a4937] shadow-sm"
              >
                <span>Find Finance &amp; Accounting Professionals</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#cfcbd0] bg-white px-5 text-[13.5px] font-semibold text-[#111827] transition-all hover:bg-[#f3f1ec]"
              >
                Post a Finance &amp; Accounting Requirement
              </a>
            </div>
          </div>

          {/* Right Column Visual / Ledger Paper Frame */}
          <div className="relative lg:col-span-6">
            {/* Top Right Label */}
            <div className="absolute -top-6 right-2 text-[10px] font-mono tracking-widest uppercase text-[#9ca3af]">
              ENGAGEMENT LEDGER — EXAMPLE
            </div>

            {/* Lined Notebook Paper Background Container */}
            <div className="relative min-h-[460px] rounded-2xl border border-[#e2decb] bg-[#fbf9f2] p-4 sm:p-6 shadow-sm overflow-hidden">
              {/* Ledger Lines Pattern */}
              <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                  backgroundImage: "linear-[#e6e2d3] 1px, transparent 1px",
                  backgroundSize: "100% 28px",
                }}
              />

              {/* Main Illustration Image */}
              <div className="relative ml-auto w-full max-w-[420px] overflow-hidden rounded-2xl shadow-md border border-[#e2decb]">
                <img
                  src="/images/finance/1.png"
                  alt="Team analyzing financial reports"
                  className="h-[310px] w-full object-cover sm:h-[350px]"
                />
              </div>

              {/* Floating Professional Badge Card */}
              <div className="absolute top-8 left-2 sm:left-4 z-10 w-[260px] rounded-2xl border border-[#e5e1d3] bg-white p-3.5 shadow-xl">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/prof/6.png"
                    alt="Example professional"
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[13px] font-bold text-[#111827]">
                      Example professional
                    </p>
                    <p className="text-[10px] text-[#6b7280]">
                      Independent · [Market]: Illustrative
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="rounded-md bg-[#f2f0e6] px-2 py-0.5 text-[10px] font-medium text-[#4b5563]">
                    FP&amp;A
                  </span>
                  <span className="rounded-md bg-[#f2f0e6] px-2 py-0.5 text-[10px] font-medium text-[#4b5563]">
                    Bookkeeping
                  </span>
                  <span className="rounded-md bg-[#f2f0e6] px-2 py-0.5 text-[10px] font-medium text-[#4b5563]">
                    [Approved area]
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#f2f0e6] pt-2 text-[10.5px]">
                  <span className="text-[#6b7280]">
                    Credential checked : [sample]
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[10px] font-semibold text-[#166534]">
                    Current
                  </span>
                </div>
              </div>

              {/* Dark Service Areas Overlay Box */}
              <div className="absolute bottom-6 left-2 sm:left-6 z-20 w-[210px] rounded-xl bg-[#0f172a] p-3 text-white shadow-2xl">
                <p className="mb-2.5 text-[9px] font-mono tracking-wider uppercase text-[#94a3b8]">
                  REPRESENTATIVE SERVICE AREAS
                </p>
                <div className="space-y-2 divide-y divide-slate-800 text-[11px]">
                  {SERVICE_AREAS.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between pt-1.5 first:pt-0"
                    >
                      <span className="font-medium text-slate-200">
                        {item.name}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Right Floating Disclaimer Pill */}
              <div className="absolute bottom-3 right-4 z-10 rounded-full border border-[#e2decb] bg-[#f5f2e8] px-3 py-1 text-[10px] font-mono text-[#78716c]">
                No balances, charts or returns shown —{" "}
                <span className="underline">[nv]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Bottom Need Help Panel */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-2xl border border-[#e2decb] bg-white p-6 shadow-sm">
          {/* Section Header & Pills */}
          <div className="flex flex-col gap-4">
            <p className="text-[13px] font-bold text-[#111827]">
              What do you need help with?
            </p>

            <div className="flex flex-wrap gap-2">
              {NEEDS.map((need) => {
                const isSelected = active === need;
                return (
                  <button
                    key={need}
                    type="button"
                    onClick={() => setActive(need)}
                    className={`rounded-full border px-4 py-1.5 text-[12px] font-medium transition-all ${
                      isSelected
                        ? "border-[#111827] bg-[#111827] text-white shadow-sm"
                        : "border-[#d8d4c7] bg-white text-[#374151] hover:border-[#0d5d46]"
                    }`}
                  >
                    {need}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Ledger Summary Row */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#f0ece1] pt-4 md:flex-row md:items-center">
            <div className="flex flex-col gap-2 font-mono text-[10px] uppercase text-[#6b7280] md:flex-row md:gap-12">
              <div>
                <span className="block text-[#a1a1aa]">SUGGESTED ROUTE</span>
                <span className="font-semibold text-[#111827]">
                  CFO ADVISORY / FP&amp;A (WHERE LIVE)
                </span>
              </div>

              <div className="max-w-md">
                <span className="block text-[#a1a1aa]">GUARDRAIL</span>
                <span className="normal-case text-[#4b5563]">
                  DOES NOT IMPLY OFFICER APPOINTMENT, FIDUCIARY AUTHORITY OR
                  FINANCING SUCCESS.
                </span>
              </div>
            </div>

            <a
              href="#"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#111827] px-5 py-2.5 text-[11.5px] font-mono tracking-wider text-white transition-all hover:bg-[#1f2937]"
            >
              BROWSE CFO ADVISORY &amp; FP&amp;A
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
