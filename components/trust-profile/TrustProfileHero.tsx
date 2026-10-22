"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionKicker from "./SectionKicker";
import SignalInspectDialog, { type SignalDetail } from "./SignalInspectDialog";

const HERO_SIGNALS: SignalDetail[] = [
  {
    title: "Identity checked",
    meta: "Individual · [market]",
    status: "Current",
    statusTone: "current",
    means: "The identity evidence or process required for this subject and market was completed.",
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

export default function TrustProfileHero() {
  const [viewer, setViewer] = useState<"public" | "owner">("public");
  const [openSignal, setOpenSignal] = useState<SignalDetail | null>(null);

  return (
    <section className="w-full px-4 pb-6 pt-8 sm:px-8 lg:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-7">
          <div className="flex flex-col gap-5 lg:col-span-8">
            <SectionKicker label="Trust profile" />
            <h1 className="max-w-[640px] text-[40px] font-bold leading-[0.92] tracking-[-0.055em] text-[#141A21] sm:text-[64px] lg:text-[92px] lg:leading-[84.79px]">
              Trust you can
              <br />
              <span className="text-[#0A6660]">inspect,</span> not just
              <br />
              accept.
            </h1>
          </div>

          <div className="flex flex-col gap-4 pb-2 lg:col-span-4">
            <p className="text-[16px] leading-[24.8px] text-[#565D67] sm:text-[17px] sm:leading-[26.35px]">
              See the approved trust signals behind a professional or firm — what was
              checked, the scope it applies to, whether it is current, and other permitted
              marketplace evidence. ZoikoRum does not reduce trust to one unexplained score.
            </p>

            <div className="inline-flex w-fit gap-1 rounded-full border border-[#E2DDD3] bg-[#EFECE5] p-1">
              <button
                type="button"
                onClick={() => setViewer("public")}
                className={`rounded-full px-3.5 py-2 text-[13px] leading-[20.15px] transition-colors ${
                  viewer === "public"
                    ? "bg-white font-semibold text-[#141A21] shadow-[0px_1px_2px_0px_rgba(15,21,27,0.1)]"
                    : "font-normal text-[#565D67]"
                }`}
              >
                Public viewer
              </button>
              <button
                type="button"
                onClick={() => setViewer("owner")}
                className={`rounded-full px-3.5 py-2 text-[13px] leading-[20.15px] transition-colors ${
                  viewer === "owner"
                    ? "bg-white font-semibold text-[#141A21] shadow-[0px_1px_2px_0px_rgba(15,21,27,0.1)]"
                    : "font-normal text-[#565D67]"
                }`}
              >
                Profile owner
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {viewer === "public" ? (
                <>
                  <Link
                    href="#signals"
                    className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] bg-[#141A21] px-5 text-[15px] font-semibold tracking-[-0.005em] text-white"
                  >
                    View trust details
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                  <Link
                    href="#"
                    className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-[#D3CCBF] bg-white px-5 text-[15px] font-semibold tracking-[-0.005em] text-[#141A21]"
                  >
                    View professional profile
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="#owner-preview"
                    className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] bg-[#141A21] px-5 text-[15px] font-semibold tracking-[-0.005em] text-white"
                  >
                    Preview as owner
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                  <Link
                    href="/verification"
                    className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-[#D3CCBF] bg-white px-5 text-[15px] font-semibold tracking-[-0.005em] text-[#141A21]"
                  >
                    Manage verification
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[36px] bg-[#D9D3C8]">
          <div className="relative min-h-[420px] w-full sm:min-h-[508px]">
            <Image
              src="/images/trust-profile/hero-workspace-410efd.png"
              alt="Professionals reviewing trust evidence together"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[rgba(15,21,27,0.25)] to-[rgba(15,21,27,0.55)]" />

            <div className="relative z-10 p-4 sm:p-9">
              <div className="flex overflow-hidden rounded-[28px] bg-white/97 shadow-[0px_60px_100px_-50px_rgba(0,0,0,0.6)] backdrop-blur-[8px]">
                <div className="relative hidden w-[280px] shrink-0 sm:block">
                  <Image
                    src="/images/trust-profile/example-professional-7ef550.png"
                    alt="An example professional"
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl bg-white/95 px-3.5 py-3">
                    <p className="text-[16px] font-semibold leading-[24.8px] text-[#141A21]">
                      Example professional
                    </p>
                    <p className="text-[12px] leading-[18.6px] text-[#565D67]">
                      Individual professional · [market]
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-3.5 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="h-px w-[18px] bg-[#0A6660]" />
                      <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#0A6660]">
                        Trust summary · example
                      </span>
                    </div>
                    <span className="rounded-[5px] border border-[#E7D5B3] bg-[#F4EAD7] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#8A5A12]">
                      Illustrative
                    </span>
                  </div>

                  <p className="text-[15.5px] font-semibold leading-[23.25px] text-[#141A21]">
                    Identity checked · 2 credential signals current · Eligibility shown for one
                    service context{" "}
                    <span className="font-normal text-[#565D67]">— descriptive, never a score.</span>
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {HERO_SIGNALS.map((signal) => (
                      <article
                        key={signal.title}
                        className="flex flex-col gap-1.5 rounded-2xl border border-[#E2DDD3] bg-white p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-[14.5px] font-semibold leading-[22.48px] text-[#141A21]">
                            {signal.title}
                          </h3>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold leading-[17px] ${
                              signal.statusTone === "current"
                                ? "border border-[#B9D7D2] bg-[#E1EEEB] text-[#0A6660]"
                                : "border border-[#E2DDD3] text-[#565D67]"
                            }`}
                          >
                            {signal.status}
                          </span>
                        </div>
                        <p className="text-[12px] leading-[16.8px] text-[#565D67]">{signal.meta}</p>
                        <button
                          type="button"
                          onClick={() => setOpenSignal(signal)}
                          className="inline-flex items-center gap-1 text-[13px] font-semibold leading-[20.15px] text-[#0A6660]"
                        >
                          Why this is shown
                          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                        </button>
                      </article>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#E7D5B3] bg-[#F4EAD7] px-3 py-2">
                    <p className="text-[12.5px] leading-[19.38px] text-[#4A3509]">
                      Trust signals support evaluation; they do not guarantee suitability, service
                      quality, outcomes or universal eligibility.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SignalInspectDialog signal={openSignal} onClose={() => setOpenSignal(null)} />
    </section>
  );
}
