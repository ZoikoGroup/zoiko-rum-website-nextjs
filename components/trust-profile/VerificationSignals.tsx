"use client";

import { useState } from "react";
import Image from "next/image";
import SectionKicker from "./SectionKicker";
import SignalInspectDialog, { type SignalDetail } from "./SignalInspectDialog";

const SIGNALS: SignalDetail[] = [
  {
    title: "Identity checked",
    meta: "Individual · [market]",
    status: "Current",
    statusTone: "current",
    means:
      "The identity evidence or process required for this subject and market was completed.",
    doesNotMean: "No guarantee of quality, fit or outcome.",
  },
  {
    title: "Credential checked",
    meta: "[Credential type] · current until [date]",
    status: "Current",
    statusTone: "current",
    means: "A defined credential was checked for the stated scope.",
    doesNotMean: "Not every credential; not a guarantee of quality.",
  },
  {
    title: "Eligibility status",
    meta: "[Service] · [jurisdiction]",
    status: "Contextual",
    statusTone: "neutral",
    means: "Eligibility shown for one service and jurisdiction context.",
    doesNotMean: "Not universal legal eligibility.",
  },
  {
    title: "Professional standing",
    meta: "Source not available for this context",
    status: "Not established",
    statusTone: "neutral",
    means: "The source doesn’t establish this signal here.",
    doesNotMean: "Neither positive nor negative — no inference.",
  },
];

const PROJECTION_STATES = [
  {
    label: "Current",
    meaning: "The authoritative source confirms an active, current signal.",
    behavior: "Displayed with label, scope, currentness and details.",
  },
  {
    label: "Needs refresh",
    meaning: "The signal is approaching its refresh window and should not be treated as fully current.",
    behavior: "Displayed with a refresh label, scope and details.",
  },
  {
    label: "Expired / stale",
    meaning: "The source no longer confirms a current signal.",
    behavior: "Shown as expired or omitted from current claims.",
  },
  {
    label: "Under review",
    meaning: "The source record is being re-evaluated and is not a settled public claim.",
    behavior: "Shown as under review; no upgraded positive inference.",
  },
  {
    label: "Not established",
    meaning: "The source doesn’t establish this signal here.",
    behavior: "Neutral unavailable state — neither positive nor negative.",
  },
  {
    label: "Not applicable",
    meaning: "This signal does not apply to the selected service or market.",
    behavior: "Shown as not applicable for the current context.",
  },
  {
    label: "Restricted",
    meaning: "A rights or policy restriction prevents public projection of this signal.",
    behavior: "Withheld from public view; the restriction is explained to the owner.",
  },
  {
    label: "Source unavailable",
    meaning: "The authoritative source cannot be reached or does not return this signal.",
    behavior: "Fails closed — a neutral unavailable state, no positive claim.",
  },
  {
    label: "Superseded",
    meaning: "A newer source record has replaced this one.",
    behavior: "Rebuilt from the current source — no orphan positive badge.",
  },
] as const;

export default function VerificationSignals() {
  const [openSignal, setOpenSignal] = useState<SignalDetail | null>(null);
  const [stateIndex, setStateIndex] = useState(0);
  const activeState = PROJECTION_STATES[stateIndex];

  return (
    <section id="signals" className="w-full px-4 pt-[72px] sm:px-8 lg:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
        <div className="grid grid-cols-1 items-end gap-6 pb-11 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionKicker label="Verification signals" className="mb-5" />
            <h2 className="text-[32px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#141A21] sm:text-[44px] lg:text-[54px] lg:leading-[56.16px]">
              What was checked — <span className="text-[#0A6660]">not more</span>
              <br className="hidden sm:block" />
              <span className="text-[#0A6660]"> than the evidence supports.</span>
            </h2>
          </div>
          <p className="text-[16px] leading-[24.8px] text-[#565D67] lg:col-span-4">
            Open any signal to understand its scope, currentness and limitations.
          </p>
        </div>

        <div className="overflow-hidden rounded-[26px] border border-[rgba(20,26,33,0.07)] bg-white">
          <div className="hidden items-center gap-3.5 border-b border-[#E2DDD3] bg-[#F6F4EF] px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6B717A] lg:flex">
            <span className="w-[200px] shrink-0">Signal</span>
            <span className="w-[120px] shrink-0">Status</span>
            <span className="flex-1">What it means</span>
            <span className="w-[376px] shrink-0">What it does not mean</span>
            <span className="w-[110px] shrink-0">Details</span>
          </div>

          {SIGNALS.map((signal) => (
            <div
              key={signal.title}
              className="grid grid-cols-1 items-center gap-3 border-b border-[#E2DDD3] px-5 py-4 last:border-b-0 lg:flex lg:gap-3.5"
            >
              <div className="w-full lg:w-[200px] lg:shrink-0">
                <p className="text-[14px] font-semibold leading-[20.3px] text-[#141A21]">
                  {signal.title}
                </p>
                <p className="text-[11.7px] leading-[16.92px] text-[#565D67]">{signal.meta}</p>
              </div>
              <div className="lg:w-[120px] lg:shrink-0">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold leading-[17.4px] ${
                    signal.statusTone === "current"
                      ? "border border-[#B9D7D2] bg-[#E1EEEB] text-[#0A6660]"
                      : "border border-[#E2DDD3] text-[#565D67]"
                  }`}
                >
                  {signal.status}
                </span>
              </div>
              <p className="flex-1 text-[14px] leading-[20.3px] text-[#141A21]">{signal.means}</p>
              <p className="w-full text-[14px] leading-[20.3px] text-[#4A3509] lg:w-[376px] lg:shrink-0">
                {signal.doesNotMean}
              </p>
              <button
                type="button"
                onClick={() => setOpenSignal(signal)}
                className="text-left text-[13px] font-semibold leading-[18.85px] text-[#0A6660] lg:w-[110px]"
              >
                Inspect →
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 pt-5 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <SectionKicker label="Projection states · how a signal can appear" />
            <div className="flex flex-wrap gap-2">
              {PROJECTION_STATES.map((state, index) => {
                const isActive = index === stateIndex;
                return (
                  <button
                    key={state.label}
                    type="button"
                    onClick={() => setStateIndex(index)}
                    className={`rounded-[10px] px-3 py-2 text-[13px] leading-[20.15px] ${
                      isActive
                        ? "border border-[#141A21] bg-[#141A21] text-white"
                        : "border border-[#D3CCBF] bg-white text-[#2A313A]"
                    }`}
                  >
                    {state.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-[#D3CCBF] bg-white px-4 py-3.5">
              <div>
                <p className="text-[14.5px] font-semibold leading-[22.48px] text-[#141A21]">
                  Credential checked
                </p>
                <p className="text-[12px] leading-[18.6px] text-[#565D67]">
                  [Credential type] · current until [date]
                </p>
              </div>
              <span className="rounded-full border border-[#B9D7D2] bg-[#E1EEEB] px-2.5 py-0.5 text-[12px] font-semibold leading-[18.6px] text-[#0A6660]">
                {activeState.label === "Current" ? "Current" : activeState.label}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-[14px] border border-[#E2DDD3] bg-white px-3.5 pt-3.5 pb-[18px]">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6B717A]">
                  Meaning
                </p>
                <p className="mt-1 text-[12.5px] leading-[18.75px] text-[#6B717A]">
                  {activeState.meaning}
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E2DDD3] bg-white px-3.5 pt-3.5 pb-[18px]">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6B717A]">
                  Public behavior
                </p>
                <p className="mt-1 text-[12.5px] leading-[18.75px] text-[#6B717A]">
                  {activeState.behavior}
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-[260px] overflow-hidden rounded-[24px] bg-[#D9D3C8] lg:col-span-4 lg:col-start-9">
            <Image
              src="/images/trust-profile/credentials-desk.png"
              alt="Credentials reviewed on a desk"
              fill
              sizes="(max-width: 1024px) 100vw, 413px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <SignalInspectDialog signal={openSignal} onClose={() => setOpenSignal(null)} />
    </section>
  );
}
