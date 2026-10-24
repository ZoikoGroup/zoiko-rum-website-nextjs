"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const TABS = [
  "With reviews",
  "No reviews yet",
  "Source unavailable",
  "Restricted",
] as const;

const SIGNALS = [
  "Experience signals",
  "Source-owned methodology",
  "Neutral cold start",
  "Governed review handling",
] as const;

const REVIEW_ROWS = [
  {
    meta: "[date] · completed engagement · source: ZoikoRum workflow",
    body: "[Approved public review text from the source]",
  },
  {
    meta: "[date] · updated / corrected",
    body: "[Current permitted version — change reference preserved]",
  },
] as const;

const BTN = {
  primary: "bg-[#0b6b5d] text-white hover:bg-[#095649] border border-[#0b6b5d]",
  secondary:
    "bg-white text-[#14232b] hover:bg-[#f7f6f1] border border-[#e1ded5]",
  dark: "bg-[#14232b] text-white hover:bg-[#0c171c] border border-[#14232b]",
} as const;

const LANE_BADGE =
  "absolute left-4 top-4 z-10 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#14232b] backdrop-blur";

export default function ReviewsReputationHero() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("With reviews");

  return (
    <main className="min-h-screen bg-[#f5f3ee] text-[#14232b] antialiased">
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-10">
        {/* Header row */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <p className="mb-6 flex items-center gap-3 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[#0b6b5d]">
              <span className="h-px w-8 bg-[#0b6b5d]" />
              Trust &amp; Safety · Reviews &amp; Reputation
            </p>
            <h1 className="text-[44px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#14232b] sm:text-[56px] lg:text-[68px]">
              See marketplace experience without mistaking it{" "}
              <span className="text-[#0b6b5d]">for verification.</span>
            </h1>
          </div>

          <div className="lg:pt-1">
            <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#4b5963]">
              ZoikoRum presents reviews and reputation signals with their source
              context, recency and methodology where available — so buyers can
              interpret prior marketplace experience and professionals can
              understand what is represented without turning feedback into a
              universal trust score.
            </p>
            <div className="mt-7 flex flex-col items-start gap-3">
              <a
                href="#"
                className={`inline-flex h-12 items-center gap-2.5 rounded-lg px-6 text-[15px] font-semibold transition-colors ${BTN.primary}`}
              >
                Find Professionals
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className={`inline-flex h-12 items-center rounded-lg px-6 text-[15px] font-semibold transition-colors ${BTN.secondary}`}
              >
                Explore Trust Framework
              </a>
            </div>
          </div>
        </div>

        {/* Lanes */}
        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-[1.62fr_auto_1fr] lg:gap-4">
          {/* Lane 1 */}
          <div className="relative min-h-[520px] overflow-hidden rounded-[28px] lg:min-h-[560px]">
            <img
              src="/images/rev/1.png"
              alt="Experience signals"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className={LANE_BADGE}>Lane 1 · Experience signals</span>

            <div className="absolute inset-x-4 bottom-4 rounded-[22px] max-w-120 max-h-95 bg-white p-4 shadow-[0_20px_50px_-15px_rgba(15,26,32,0.45)] sm:inset-x-5 sm:bottom-5">
              <div className="flex flex-wrap gap-1.5 border-b border-[#ebe9e1] pb-3">
                {TABS.map((t) => {
                  const selected = tab === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                        selected
                          ? "border border-[#d6d3c8] bg-white text-[#14232b] shadow-sm"
                          : "border border-transparent text-[#5b6670] hover:text-[#14232b]"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center gap-4 rounded-xl border border-[#ebe9e1] p-3.5">
                <div className="rounded-lg bg-[#EFECE5] px-5 py-3 font-mono text-[22px] font-semibold text-[#141A21]">
                  [Value]
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#14232b]">
                    Reputation summary · example
                  </p>
                  <p className="mt-0.5 font-mono text-[12px] text-[#5b6670]">
                    [n] reviews · last review [date] · method v[n]
                  </p>
                  <a
                    href="#"
                    className="mt-1 inline-block text-[13px] font-semibold text-[#0b6b5d] hover:underline"
                  >
                    How this is calculated
                  </a>
                </div>
              </div>

              <ul className="mt-3 space-y-2">
                {REVIEW_ROWS.map((row) => (
                  <li
                    key={row.meta}
                    className="rounded-xl border border-[#ebe9e1] px-3.5 py-2.5"
                  >
                    <p className="font-mono text-[11px] text-[#7a848c]">
                      {row.meta}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#14232b]">
                      {row.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="relative hidden w-8 items-center justify-center lg:flex">
            <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#c9c6bb]" />
            <span className="relative -rotate-90 whitespace-nowrap bg-[#f5f3ee] px-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#6b7580]">
              Not the same thing
            </span>
          </div>

          {/* Lane 2 */}
          <div className="flex flex-col overflow-hidden rounded-[28px] bg-white lg:self-start">
            <div className="relative h-[250px] sm:h-[290px]">
              <img
                src="/images/rev/2.png"
                alt="Professional verification"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className={LANE_BADGE}>Lane 2 · Verification</span>
            </div>
            <div className="p-6">
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#14232b]">
                Professional Verification
              </h2>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#4b5963]">
                Identity, credentials and professional standing or eligibility —
                defined checks with scope and currentness. Reviews never stand
                in for them.
              </p>
              <a
                href="#"
                className={`mt-6 inline-flex h-12 items-center rounded-lg px-6 text-[15px] font-semibold transition-colors ${BTN.dark}`}
              >
                Explore Professional Verification
              </a>
            </div>
          </div>
        </div>

        {/* Footer notes */}
        <ul className="mt-6 flex flex-wrap gap-x-2 text-[13px] font-medium text-[#14232b]">
          {SIGNALS.map((item, i) => (
            <li key={item} className="flex items-center gap-2">
              {item}
              {i < SIGNALS.length - 1 && (
                <span className="text-[#9aa1ac]">·</span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-3 max-w-4xl text-[13px] leading-relaxed text-[#5b6670]">
          Reviews reflect marketplace experience where available. They
          don&apos;t replace identity, credential, eligibility or
          professional-standing checks, and they don&apos;t guarantee future
          outcomes.
        </p>
      </section>
    </main>
  );
}
